# Utilities for GSDC TEM Cluster

## **cluster.quota**

Run the `cluster.quota` command to check storage quota limits and usage on the Lustre filesystem (`/tem`).
This tool is available on **every node you can log in to** — both login nodes and the data transfer node.

It shows three sections — your home directory, your group's scratch directories, and site archive
directories — but **only the ones you have permission to read**. Directories belonging to other users
or groups are skipped; that is normal and is not an error.

```bash
$> which cluster.quota
/usr/local/bin/cluster.quota
```

### **Basic usage**

<!-- Real output from tem-login01-el9 (2026-12-08), user and group names replaced. TODO(el9): the last line still points to the al9 guide — automation-9 tools/cluster.quota needs the el9 URL for tem-vm; update this example after that fix. -->

```bash
$> cluster.quota

  ┌───────────────────────────────────┐
  │ GSDC TEM 클러스터 — 스토리지 쿼터 │
  └───────────────────────────────────┘

  파일시스템 /tem   2.8P / 7.1P  ██████████▍···············  40%
  실행        <UserID> @ tem-login01-el9   2026-12-08 12:29

  ┌───────────┐
  │ 사용자 홈 │
  └───────────┘

  경로                                        PROJID      사용       한도 사용률                                파일 수
  /tem/home/<UserID>                            3048     31.3G   제한없음      - ··························     269,958 ← 내 홈
  … 63개 중 1개를 표시했습니다 (권한 없음 62개). 전부 보시려면 --all 을 붙여 주세요.

  ┌───────────────────┐
  │ 연구그룹 스크래치 │
  └───────────────────┘

  경로                                        PROJID      사용       한도 사용률                                파일 수
  /tem/scratch/<GroupDir>                       2002     63.1T      80.0T  78.9% ████████████████████▋·····   1,992,355
  … 29개 중 1개를 표시했습니다 (권한 없음 28개). 전부 보시려면 --all 을 붙여 주세요.

  ┌─────────────────┐
  │ 사이트 아카이브 │
  └─────────────────┘

  표시할 항목이 없습니다 — 3개 중 접근 가능한 것이 없습니다.
  (소속 그룹이 아닌 디렉토리는 접근이 차단됩니다. 정상입니다.)

  사용자 가이드 https://tem-docs.readthedocs.io/en/al9   ·   클러스터 자원·작업 현황은 cluster.monitor 를 참고하세요.
```

### **Options**

| Option | Description |
|---|---|
| `--all` | Also list directories you cannot read, with the reason (`권한 없음`, `경로 없음`). |
| `--brief` | One tab-separated line per directory. Convenient for scripts and `grep`. |
| `--json` | Machine-readable JSON. Includes unreadable entries with their error. |
| `--path PATH` | Query only the given path. May be repeated. |
| `--width N` | Force the table width instead of following the terminal. |
| `--no-color` | Disable colour. Colour is disabled automatically when the output is piped. |
| `-h`, `--help` | Show the option list. |

The exit status is `0` normally, `1` if any directory is over its hard limit or inside the grace
period, and `2` if the query itself failed. This lets you use it in a job script:

```bash
cluster.quota --brief > /dev/null || echo "Quota exceeded - check before submitting"
```

### **More examples**

```bash
# One line per directory (path, project ID, used, limit, use%, files)
$> cluster.quota --brief
/tem/home/<UserID>	3048	31.3G	제한없음	-	269,958
/tem/scratch/<GroupDir>	2002	63.1T	80.0T	78.9%	1,992,355

# A single directory
$> cluster.quota --path /tem/scratch/<GroupDir>

# Everything the tool looked at, including what it could not read
$> cluster.quota --all

# JSON, e.g. to extract the used bytes of your scratch directory
$> cluster.quota --json | python3 -c 'import json,sys; [print(e["path"], e["quota"]["used_kb"]) for s in json.load(sys.stdin)["sections"] for e in s["entries"] if e["quota"]]'
```

### **Reading the output**

* **경로** : the directory being reported
* **PROJID** : Lustre project ID. Quotas on `/tem` are tracked per project ID, not per user or group
* **사용** : space currently used
* **한도** : the **hard** limit. `제한없음` means no limit has been set
* **사용률** : used ÷ hard limit, with a bar. Shown as `-` when there is no limit
* **파일 수** : number of files (inodes) in use
* **`… N개 중 1개를 표시했습니다 (권한 없음 …)`** : directories of other users or groups that you cannot read are counted but not listed. Add `--all` to list them with the reason

!!! note "`제한없음` is normal for home directories"
    Home directories usually have no explicit quota, so `한도` shows `제한없음` and `사용률` shows `-`.
    This does not mean your quota is zero — the directory is bounded only by the overall `/tem`
    capacity. Group scratch directories normally do have a limit.

!!! warning "Running out of inodes looks different from running out of space"
    A directory can hit its **file-count** limit while plenty of space remains, and writes will start
    failing. `cluster.quota` flags that separately as `파일 수 초과` / `파일 수 임박`, so check the
    `파일 수` column as well as `사용률`.

!!! tip "If a directory you expect is missing"
    The tool only reports directories your account can open. If your group's scratch directory does
    not appear, you are probably not a member of that group — contact the administrator rather than
    assuming the quota is gone.

## **cluster.monitor**

Run the `cluster.monitor` command to watch the utilization of all compute nodes and the jobs currently
running on them. This tool is available on both login nodes and on the `tem-dm01-el9` data transfer node.

It refreshes automatically every 10 seconds and is interactive. Unlike a plain node listing, it shows
**per-job host memory and GPU memory**, so you can see how much of what you requested a job is
actually using.

```bash
$> which cluster.monitor
/usr/local/bin/cluster.monitor
```

### **Basic usage**

```bash
$> cluster.monitor
```

The screen has three parts, top to bottom:

1. **Summary** — a saturation strip (one cell per node) next to the CPU / GPU / memory totals of the whole cluster.
   An alert line appears under the title only when something needs attention: nodes that are down or offline,
   stale GPU readings, jobs using more memory than they requested, or jobs that received a GPU but have not used it for 10 minutes.
2. **Node tables** — GPU nodes and CPU nodes. On a terminal at least 140 columns wide the two tables are drawn side by side
   (GPU on the left, CPU on the right); on a narrower terminal they are stacked in one table, GPU nodes first.
3. **Job table** — running and queued jobs with their host-memory and GPU-memory use, and the nodes allocated to each job.

When the node and job tables do not fit the terminal height (and it is at least 150 columns wide), the screen switches to a
**side-by-side view**: nodes on the left, jobs on the right. Press `v` to cycle between automatic, table and side-by-side views.

In the interactive view, newly started jobs and nodes whose state changed are highlighted for one refresh, and the title bar counts the jobs that finished.

A snapshot taken with `--once` on a 140-column terminal (no jobs running; at that moment `tem-gpu[01-04]-el9` were down, so their GPU readings were old):

<!-- Real output: tem-login01-el9, 2026-12-08 12:30. -->

```bash
$> cluster.monitor --once --no-color --width 140
── GSDC TEM 클러스터 모니터    2026-12-08 12:30:07   보기: 표 (자동) ───────────────────────────────────────────────────────────────────────
  포화도 노드별 코어               │ [CPU]      0 /    816 cores  (  0.0 %)  ········································
  GPU[12대] ············ 가동 0/12 │ [GPU]      0 /     20 ea     (  0.0 %)  ········································
  CPU[12대] ············ 가동 0/12 │ [MEM]      0 /   8468 GiB    (  0.0 %)  ········································
── 클러스터 노드 ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
NODE          QUEUE STAT GPU   GPU MEM/MODEL  CPU       MEM GiB T/U/F   │ NODE          QUEUE STAT CPU              MEM GiB T/U/F  TREND
─────────────────────────────────────────────────────────────────────── │ ──────────────────────────────────────────────────────────────────
tem-gpu01-el9 gpuQ  down 1/0/1 0.0G (70863s!… 28/0/28    353/   0/ 353  │ tem-cpu01-el9 cpuQ  free 40/0/40   ······  353/   0/ 353 ········▁
tem-gpu02-el9 gpuQ  down 1/0/1 0.0G (70871s!… 28/0/28    353/   0/ 353  │ tem-cpu02-el9 cpuQ  free 40/0/40   ······  353/   0/ 353 ········▁
tem-gpu03-el9 gpuQ  down 1/0/1 0.0G (70858s!… 28/0/28    353/   0/ 353  │ tem-cpu03-el9 cpuQ  free 40/0/40   ······  353/   0/ 353 ········▁
tem-gpu04-el9 gpuQ  down 1/0/1 0.0G (70887s!… 28/0/28    353/   0/ 353  │ tem-cpu04-el9 cpuQ  free 40/0/40   ······  353/   0/ 353 ········▁
tem-gpu05-el9 gpuQ  free 2/0/2 0.2G RTX PRO … 28/0/28    353/   0/ 353  │ tem-cpu05-el9 cpuQ  free 40/0/40   ······  353/   0/ 353 ········▁
tem-gpu06-el9 gpuQ  free 2/0/2 0.2G RTX PRO … 28/0/28    353/   0/ 353  │ tem-cpu06-el9 cpuQ  free 40/0/40   ······  353/   0/ 353 ········▁
tem-gpu07-el9 gpuQ  free 2/0/2 0.2G RTX PRO … 28/0/28    353/   0/ 353  │ tem-cpu07-el9 cpuQ  free 40/0/40   ······  353/   0/ 353 ········▁
tem-gpu08-el9 gpuQ  free 2/0/2 0.2G RTX PRO … 28/0/28    353/   0/ 353  │ tem-cpu08-el9 cpuQ  free 40/0/40   ······  353/   0/ 353 ········▁
tem-gpu09-el9 gpuQ  free 2/0/2 0.2G RTX PRO … 28/0/28    353/   0/ 353  │ tem-cpu09-el9 cpuQ  free 40/0/40   ······  353/   0/ 353 ········▁
tem-gpu10-el9 gpuQ  free 2/0/2 0.2G RTX PRO … 28/0/28    353/   0/ 353  │ tem-cpu10-el9 cpuQ  free 40/0/40   ······  353/   0/ 353 ········▁
tem-gpu11-el9 gpuQ  free 2/0/2 0.2G RTX PRO … 28/0/28    353/   0/ 353  │ tem-cpu11-el9 cpuQ  free 40/0/40   ······  353/   0/ 353 ········▁
tem-gpu12-el9 gpuQ  free 2/0/2 0.2G RTX PRO … 28/0/28    353/   0/ 353  │ tem-cpu12-el9 cpuQ  free 40/0/40   ······  353/   0/ 353 ········▁
── 실행 중 0건 / 대기·기타 0건 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
  실행 중인 job이 없다.
────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
```

### **Interactive keys**

| Key | Action |
|---|---|
| `f` | Refresh now, without waiting for the next automatic update |
| `j` | Show / hide the job table |
| `n` | Show / hide the node table |
| `v` | Cycle the layout: automatic → table → side-by-side |
| `g` | Show / hide per-GPU detail (which process is using which card or MIG instance) |
| `c` | Toggle colour |
| `q` | Quit (`Ctrl-C` also works) |

### **Options**

| Option | Description |
|---|---|
| `--once` | Print one frame and exit. Use this when piping to a file or another command. |
| `--interval N` | Automatic refresh period in seconds (default `10`). |
| `--view {auto,table,side}` | Start in the given layout. `auto` (default) picks side-by-side when the tables do not fit the screen height. |
| `--gpu-detail` | Start with the per-GPU detail section already open. |
| `--no-jobs` | Start with the job table hidden. |
| `--no-gpu-probe` | Skip GPU collection entirely and show PBS information only. Fastest. |
| `--width N` / `--height N` | Force the screen width / height instead of following the terminal. |
| `--no-color` | Disable colour. |
| `--color always` | Keep colour even when piping, e.g. `cluster.monitor --once --color always \| less -R`. |
| `--style {auto,fancy,plain}` | `fancy` draws title bars, panel borders and striped rows; `plain` is the older, undecorated look. `auto` (default) decorates when colour is on. |
| `--ascii` | Draw borders and bars with ASCII characters. Use this if the tables look misaligned (e.g., PuTTY or iTerm2 with East Asian ambiguous-width characters drawn double-width). |
| `-h`, `--help` | Show the option list. |

```bash
# A single snapshot, e.g. to paste into a mail or a ticket
$> cluster.monitor --once --no-color > cluster-$(date +%F).txt

# Watch more frequently while a job starts up
$> cluster.monitor --interval 3

# See which process is holding which GPU card
$> cluster.monitor --gpu-detail
```

### **Reading the output**

* **포화도** : one cell per node, cell height is how busy that node is. A quick look at where the load sits
* **NODE / QUEUE / STATE** : node name, the queue it belongs to, and its scheduler state
    - `free` : the node has free resources and can accept more jobs
    - `job-busy` : all of the node's resources are allocated
    - `offline` : running jobs continue, but no new jobs will be placed (maintenance, reboot, fault)
    - `down` : the node is unavailable
* **GPU** : total / in use / free GPU count, with a bar. On MIG nodes each 48GB MIG instance counts as one GPU
* **GPU MODEL/MEM** : the card model as reported by the driver, and GPU memory currently in use.
  `(12s)` is how old the reading is; a `!` after it (e.g. `(70863s!`) means the reading is too old to trust
* **CPU** : total / in use / free cores
* **MEM GiB T/U/F** : total / used / free host memory
* **TREND(코어)** : recent core-usage history for that node
* **Host-Mem(Used/Requested)** : how much host memory the job is actually using against what it
  requested with `-l mem=`. A full bar means the job is close to its limit and may be killed
* **GPU-Mem(Used)** : GPU memory the job holds, and the number of processes (`1p`)
* The nodes allocated to each job are listed in `node/slot*cores` form (e.g. `tem-gpu05-el9/0*8`) —
  at the end of the job line on a wide terminal, or on the line under the job on a narrow one

!!! tip "Use it to size your next job"
    If `Host-Mem(Used/Requested)` is consistently far below what you asked for, you are reserving
    memory that other jobs could use, and your job may wait longer in the queue than necessary.
    If the bar is full, raise `-l mem=` before the job is killed for exceeding its limit.

!!! note "GPU nodes are not uniform"
    All GPU nodes have the same card (NVIDIA RTX PRO 6000 Blackwell 96GB), but most of them split it into two 48GB
    MIG instances while `tem-gpu[01-04]-el9` give the whole card to one job (see [Batch Queues](../batch/queue.md)).
    Check which node and GPU your job landed on before concluding that a failure is a program bug.

## **TMUX**

Tmux is a terminal multiplexer that lets you create several "pseudo terminals (sessions)" from a single terminal. 
This is useful for running multiple programs over a single connection, such as when connecting remotely via SSH.

Tmux also decouples your programs from the main terminal, protecting them from accidental disconnects. You can detach tmux from the current terminal, 
and your programs will keep running safely in the background. Later, you can reattach tmux to the same or a different terminal.

### **Automatic tmux session at login**

On the login nodes (`tem-login01-el9`, `tem-login02-el9`) and the data transfer node (`tem-dm01-el9`), **every interactive SSH login starts a new tmux session** for you.

* Only interactive logins are affected. `scp`, `sftp`, `rsync` and `ssh <node> <command>` are not.
* When you close the last window of the session (`exit`), the SSH login ends as well.
* When you **detach** (`Ctrl-b` then `d`), the SSH login also ends, but the session and the programs in it keep running on that node.
  Log in to **the same node** again and run `tmux attach` (or `tmux attach -t <session>`) to get back to it.
* Sessions live on the node where they were created. A session started on `tem-login01-el9` cannot be attached from `tem-login02-el9`.

!!! note "Login messages are hidden behind tmux"
    Because tmux takes over the screen right after login, you may not see the login message (MOTD). Run `cat /etc/motd /etc/motd.d/*` to read it.

### **Session lock**

A tmux session **locks itself after 60 minutes without input**, to protect a terminal you left unattended.
You can also lock it at any time with **`Ctrl-b`** then **`X`** (capital X).

To unlock, enter the same two factors as for an SSH login: your **password**, then the **6-digit OTP code** from your authenticator app.

<!-- Confirmed on tem-vm (user report, 2026-12-08): vlock asks for password + OTP. -->

!!! info
    The lock protects an unattended screen; it does not stop the programs running in the session. They keep running while the session is locked.

### **Turning the automatic session off**

If tmux gets in the way — for example in the VS Code remote terminal, or when you run X11 GUI programs
(a reattached session may keep an old `DISPLAY` value) — create an empty `~/.notmux` file in your home directory:

```bash
$> touch ~/.notmux
```

Your next login starts a plain shell. Remove the file (`rm ~/.notmux`) to turn the automatic session back on.
You can still start tmux yourself at any time by typing `tmux`.

### **Listing all the tmux sessions**

To list all tmux sessions you have on the current node, type **`tmux ls`**.

```bash
$> tmux ls
0: 1 windows (created Mon Dec  8 09:21:30 2026)
1: 2 windows (created Mon Dec  8 13:02:43 2026) (attached)
```

### **Switching between tmux sessions or windows**

Tmux operates through keybindings (keyboard shortcuts) triggered by pressing the **prefix** combination.

By default, the prefix is **`Ctrl+b`**. After that, for instance, press **`c`** to create a new window in the current session.

To switch between tmux sessions (or windows), press **`Ctrl+b`**, then **`w`**, select one with the arrow keys and press `Enter`.

### **Useful keybindings**

The cluster uses tmux's standard keybindings, plus `X` for locking the session. Press the prefix (`Ctrl-b`) first, then:

| Key | Action |
|---|---|
| `c` | New window |
| `n` / `p` | Next / previous window |
| `w` | Choose a session or window from a tree |
| `%` | Split the pane left and right |
| `"` | Split the pane top and bottom |
| arrow keys | Move between panes |
| `z` | Zoom the current pane in / out |
| `[` | Scroll mode (move with arrow keys or `PgUp`/`PgDn`, `q` to leave) |
| `d` | Detach — the session keeps running; the SSH login ends |
| `x` / `&` | Close the current pane / window |
| `X` | Lock the session (unlock with your login password) |
| `?` | Show all keybindings |

You can add your own settings in `~/.tmux.conf`.
