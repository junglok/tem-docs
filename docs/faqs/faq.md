# FAQs

Find what you are seeing in the table below and follow the link, or browse the questions in the table of contents.
If nothing here helps, open a ticket on the __[GSDC DigitalHub Portal](https://portal.gsdc.kr)__ (__Technical Support__ → __Contact Support__).

| What you see | Where to look |
|---|---|
| Login fails after several attempts, or the connection is refused before the password prompt | [I can't log in after several failed attempts](#releasing-the-account-lock) |
| Your OTP code is rejected, or you lost the phone with your authenticator app | [My OTP code doesn't work, or I lost my phone](#otp-not-working) |
| Your password has expired, or SSH login says `Password expired. Change your password now.` | [My password has expired](#password-expired) |
| The terminal shows `... is now locked by [UserID]` | [My terminal is locked](#terminal-locked) |
| `module avail` does not show a module you expect | [`module avail` can't find a module](#module-avail-missing) |
| A job ended early; `job killed: mem ... exceeded limit` or `Exit_status = -27` | [My job was killed for exceeding its memory limit](#job-killed-for-exceeding-its-memory-limit) |
| You want to use your al9 CryoSPARC instance on the el9 cluster | [Moving a CryoSPARC instance from al9 to el9](#moving-a-cryosparc-instance-from-the-al9-cluster-to-the-new-el9-cluster) |
| `cryosparcm start` fails or the web UI does not come up | [CryoSPARC does not start](#cryosparc-does-not-start) |
| CryoSPARC job shows __Failed to launch!__ | [CryoSPARC job fails to launch](#cryosparc-failed-to-launch) |
| CryoSPARC job stops with __no heartbeat received__ | [CryoSPARC job: no heartbeat received](#cryosparc-no-heartbeat) |
| CryoSPARC particle job fails while caching particles | [CryoSPARC job fails with SSD caching](#cryosparc-ssd-caching) |

## Accounts, password and OTP { .faq-cat }

### I can't log in after several failed attempts { #releasing-the-account-lock .faq-q }

**In short:** wait 10 minutes and try again with the correct password and a fresh OTP code. If the connection is refused before you even get a password prompt, ask for your address to be unblocked.

Two separate protections apply on the login and data transfer nodes:

| | What triggers it | What you see | How it is released |
|---|---|---|---|
| **Account lock** | 5 failed logins (password or OTP) within 15 minutes | Password and OTP are rejected even when correct | Automatically after **10 minutes** |
| **Address block** | Repeated failed logins from the same network address within an hour | The connection is refused or times out **before** any password prompt | Only by an administrator |

If you still cannot log in after 10 minutes, or your address is blocked, open a ticket on the __[GSDC DigitalHub Portal](https://portal.gsdc.kr)__ (__Technical Support__ → __Contact Support__).
Include your **UserID**, the **login node** you tried, and your **public IP address**.

### My OTP code doesn't work, or I lost my phone { #otp-not-working .faq-q }

**In short:** reset the OTP on the portal and register it again.

* **Lost or replaced phone, or reinstalled the authenticator app** — on the __[GSDC DigitalHub Portal](https://portal.gsdc.kr)__ login page, use __OTP 초기화__ (reset OTP), or __비밀번호 및 OTP 초기화__ (reset password and OTP) if you also forgot the password. Then register the new OTP as in [OTP — Registering OTP](../account/otp.md#registering-otp).
* **Codes are rejected although the app shows them** — check that the phone's clock is set automatically (network time). OTP codes are time-based, so a clock that is off by more than about a minute produces wrong codes.
* **Each code works only once.** If you are asked for OTP twice in a row (for example when changing a password), wait for the next code.

### My password has expired { #password-expired .faq-q }

**In short:** renew it on the __[GSDC DigitalHub Portal](https://portal.gsdc.kr)__ — log in there and set a new password, then use the new password for SSH.

1. Open __[https://portal.gsdc.kr](https://portal.gsdc.kr)__ and log in with your **UserID**, your **current (expired) password** and the **6-digit OTP** code.
2. The portal asks you to set a new password. Enter the new password twice and save it.
   The password must be at least 9 characters and contain letters, numbers and special characters.
3. Log in to the login nodes with the **new password** (`First Factor`) and an OTP code (`Second Factor`) as usual — see [SSH Login](../account/ssh.md).

!!! tip "Forgot the password as well?"
    Use __비밀번호 및 OTP 초기화__ (reset password and OTP) under the login button on the portal, then set a new password and register OTP again
    as in [OTP — Registering OTP](../account/otp.md#registering-otp).

!!! note "Changing the password over SSH is not needed"
    If an SSH login says `Password expired. Change your password now.`, press `Ctrl-C` and renew the password on the portal instead.

### My terminal is locked { #terminal-locked .faq-q }

**In short:** unlock it with your **password and OTP code**, the same two factors as for an SSH login.

On the login and data transfer nodes your SSH session runs inside tmux, which locks the session after **60 minutes** without input
(or immediately with `Ctrl-b` then `X`). A locked session looks like this:

```bash
This tty (pts/1) is not a virtual console.

The pts/1 is now locked by [UserID].
Password: 
```

Enter your password, then the current 6-digit OTP code from your authenticator app. If the code is rejected, wait for the next one — each code can be used only once.

The programs in the session keep running while it is locked. See [Utilities — TMUX](../service/util.md#session-lock) for details, including how to turn the automatic tmux session off.

<!-- Confirmed on tem-vm (user report, 2026-12-08): vlock asks for password + OTP. -->

## Software modules { .faq-cat }

### `module avail` can't find a module { #module-avail-missing .faq-q }

**In short:** your personal Lmod cache is probably out of date — delete it.

1. Check whether the module appears when the cache is ignored:

    ```bash
    $> module --ignore_cache avail
    ```

2. If it does, remove your old cache and list the modules again:

    ```bash
    $> rm -rf ~/.cache/lmod
    $> module avail
    ```

If the module is still missing, it may not be installed on the el9 cluster yet — check [Data Analysis Tools](../service/tools.md).

## Batch jobs (PBS) { .faq-cat }

### My job was killed for exceeding its memory limit { #job-killed-for-exceeding-its-memory-limit .faq-q }

**In short:** every job is limited to the memory it requests (`mem=`). Reaching that limit ends the job immediately, so request what the job really uses plus 10–20%.

This is one of the most common causes of failed jobs, so check it first when a job ends unexpectedly. Resubmitting with the same request will fail the same way.

**Step 1. Check whether the job was killed for memory**

* **CryoSPARC jobs** — look at `cluster.err` in the job directory:

    ```bash
    $> tail <project directory>/J71/cluster.err
    =>> PBS: job killed: mem 335544540kb exceeded limit 335544320kb
    ```

* **Any job** (finished within about the last two weeks) — compare used and requested memory:

    ```bash
    $> qstat -xf <job ID> | grep -E "resources_used.mem|Resource_List.mem|Exit_status"
    ```

    If `resources_used.mem` equals `Resource_List.mem` and `Exit_status = -27`, the job hit its memory limit.

**Step 2. Find out how much memory the job needs**

* **While it runs** — `cluster.monitor` on a login node shows each job's host memory as **used / requested** (see [cluster.monitor](../service/util.md#clustermonitor)).
* **After it finished successfully** — `resources_used.mem` from `qstat -xf` (Step 1) is what it used.

**Step 3. Set the request**

* **Job scripts** — set `mem=` in the `select` statement, e.g. `#PBS -l select=1:ncpus=4:ngpus=1:mem=128GB` (see [PBS Job Scripts](../batch/jobscripts.md)).
* **CryoSPARC** — adjust the `ram_gb_multiplier` custom variable of the cluster submission script, at the instance, lane or job level (see [CryoSPARC](../apps/cryosparc.md#adjusting-memory-requirements-of-cryosparc-jobs)).

!!! tip "If even the largest request fails"
    A node can only provide so much memory (see [Batch Queues](../batch/queue.md) for each node's limit). Near that limit, a bigger request will not help —
    reduce the job's memory footprint instead, e.g. by downsampling (Fourier cropping) particle images or splitting the dataset.

The memory a job needs depends on your data and settings, so the operations team cannot set it for you. If you are unsure, open a ticket with the job ID.

## CryoSPARC { .faq-cat }

### Moving a CryoSPARC instance from al9 to el9 { #moving-a-cryosparc-instance-from-the-al9-cluster-to-the-new-el9-cluster .faq-q }

<!-- TODO(el9): confirm the migration policy with the operations team before publishing: who runs it (admin automation or the group), whether the instance must first be upgraded to the el9 target version (5.0.7), and whether the worker needs reinstalling for the Blackwell GPUs. The steps below are a draft. -->

**In short:** stop the instance on the al9 login server, change `CRYOSPARC_MASTER_HOSTNAME` in `config.sh` to an el9 login server, and start it there.

Your instance's files are in your group's scratch directory (`/tem/scratch/<GroupDir>/.cryosparc`), which both clusters share — no new installation is needed.
The master, however, runs on one login node and sends jobs to that cluster's batch system, so it must be pointed at an el9 login server.

!!! danger "Never run the same instance on both clusters"
    An instance has one database. Starting it on an el9 login server while it still runs on an al9 login server can corrupt the database.
    Always stop it on the old server first.

1. **Stop the instance on the al9 login server.** Log in to `tem-ui-al9.sdfarm.kr` or `tem-cs-al9.sdfarm.kr` with the group's representative account:

    ```bash
    $> cryosparcm stop
    $> pgrep -u $USER -af cryosparc      # must print nothing
    ```

2. **Change the master host name.** Log in to `tem-login01-el9.sdfarm.kr` or `tem-login02-el9.sdfarm.kr` with the same account and edit
   `/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/config.sh`:

    === "Before (al9)"
        ```bash
        export CRYOSPARC_MASTER_HOSTNAME="tem-ui-al9.gsdc.internal"   # or tem-cs-al9.gsdc.internal
        ```
    === "After (el9)"
        ```bash
        export CRYOSPARC_MASTER_HOSTNAME="tem-login01-el9.gsdc.internal"   # or tem-login02-el9.gsdc.internal
        ```

    Use the name of **the el9 login server you are on**: from CryoSPARC v5, `cryosparcm` refuses to run when this name does not match the node.

3. **Start it on el9 and check it.**

    ```bash
    $> cryosparcm start
    $> cryosparcm status
    ```

4. **Reconnect the web UI** through an SSH tunnel to the new login server — see [CryoSPARC — Launching CryoSPARC instance](../apps/cryosparc.md#launching-cryosparc-instance).

!!! info "Still on the old SL7 (Torque) lane?"
    Instances whose `TEM-FARM` lane still uses the SL7-era Torque syntax (`#PBS -l nodes=...`) must first be migrated as described in the
    [al9 guide](https://tem-docs.readthedocs.io/en/al9/faqs/faq/#migrating-cryosparcs-tem-farm-lane-from-old-sl7-to-new-al9-based-cluster).

### CryoSPARC does not start { #cryosparc-does-not-start .faq-q }

**In short:** stop CryoSPARC, make sure no old process or socket file is left, then start it again — on the login server named in `config.sh`.

1. **Stop it** on the login server where the instance runs, using the representative account:

    ```bash
    $> cryosparcm stop
    ```

2. **Kill leftover processes.** Replace `<AccountName>` with the representative account:

    ```bash
    $> ps aux | grep <AccountName> | grep cryosparc
    $> ps aux | grep <AccountName> | grep -E "cryosparc|node" | awk '{print $2}' | xargs -I{} kill -9 {}
    ```

3. **Remove stale socket files** of your account in `/tmp`:

    ```bash
    $> ls -al /tmp | grep <AccountName> | grep sock
    srwx------.  1 userid  userid  0 Jun 24 16:39 cryosparc-supervisor-6276.sock
    srwx------.  1 userid  userid  0 Jun 24 16:39 mongodb-39000.sock
    $> rm /tmp/cryosparc-supervisor-6276.sock /tmp/mongodb-39000.sock
    ```

4. **Start it again.** Startup can take several minutes; refresh the web UI until it appears.

    ```bash
    $> cryosparcm start
    ```

!!! tip "Started on the wrong login server?"
    `cryosparcm` only runs on the login server named in `CRYOSPARC_MASTER_HOSTNAME` (check it with `cryosparcm env | grep MASTER_HOSTNAME`).
    Log in to that server, or follow [Moving a CryoSPARC instance from al9 to el9](#moving-a-cryosparc-instance-from-the-al9-cluster-to-the-new-el9-cluster).

### CryoSPARC job fails to launch { #cryosparc-failed-to-launch .faq-q }

**In short:** set __`Number of GPUs to parallelize`__ to **1**.

A CryoSPARC job runs on a single node; unlike RELION it cannot spread over several nodes. On the el9 cluster each GPU node has one physical card,
and on most nodes that card is split into two 48GB MIG instances — a CryoSPARC job can use only one of them (see [Batch Queues — MIG](../batch/queue.md#mig-multi-instance-gpu)).

Set the option under `Compute Settings` in the job builder:

![cryosparc-maxgpus](../images/cryosparc-maxgpus.png)

<!-- TODO(el9): verify on tem-vm that a 2-GPU CryoSPARC job on a MIG node fails or uses one instance, and adjust the wording. -->

### CryoSPARC job: no heartbeat received { #cryosparc-no-heartbeat .faq-q }

**In short:** the job almost always ran out of memory — raise its memory request.

The batch system ends jobs that exceed their requested memory, and CryoSPARC then reports that it received no heartbeat:

![cryosparc-noheartbeat](../images/cryosparc-noheartbeat.png)

Confirm the cause and choose a new request as in [My job was killed for exceeding its memory limit](#job-killed-for-exceeding-its-memory-limit).

!!! note
    A too-low limit on open files used to cause the same error. On the el9 cluster jobs may open up to 1,048,576 files, so this is no longer a likely cause.

### CryoSPARC job fails with SSD caching { #cryosparc-ssd-caching .faq-q }

**In short:** turn off __`Cache particle images on SSD`__ — the compute nodes have no SSD cache.

In particle-processing jobs (Ab-Initio, Homogeneous Refinement, 2D Classification, 3D Variability, ...) the option is at the bottom of the job builder under `Compute Settings`.
To turn it off for every new job in a project, run:

```bash
$> cryosparcm cli "set_project_param_default('P1', 'compute_use_ssd', False)"
```

Replace `P1` with your project ID.

### Resetting a CryoSPARC user's password { #cryosparc-reset-password .faq-q }

The group's representative user (e.g., PI) can reset the password of a non-administrator CryoSPARC user.
Log in to the login server where the instance runs with the representative account and run:

```bash
$> cryosparcm resetpassword --email <email address> --password <new password>
```

### Upgrading (or downgrading) CryoSPARC { #cryosparc-upgrade .faq-q }

**In short:** stop jobs → back up the database → update the master → reinstall the worker → start. The worker must be reinstalled by hand because our instances use a cluster installation.

For background, see the official guide: [Software updates](https://guide.cryosparc.com/setup-configuration-and-management/software-updates).
Run every step on the login server where the instance runs (`tem-login01-el9` or `tem-login02-el9`), as the group's representative account.

1. **Check the available versions.**

    ```bash
    $> cryosparcm update --check        # is a newer version available?
    $> cryosparcm update --list         # all versions you can install
    ```

2. **Stop CryoSPARC.** Wait for running jobs to finish (or kill them), then stop the instance and clean up leftovers as in
   [CryoSPARC does not start](#cryosparc-does-not-start), steps 1–3.

3. **Back up the database.** Strongly recommended — it is your only way back if the update fails.

    ```bash
    $> cryosparcm backup
    Backing up to /tem/scratch/<GroupDir>/.cryosparc/cryosparc_database/backup/cryosparc_backup_2026_12_08_15h00.archive
    ...
    Complete!
    $> cryosparcm stop
    ```

4. **Update the master** — to the newest version, or to a specific one:

    ```bash
    $> cryosparcm update                       # newest version
    $> cryosparcm update --version=vXX.YY.ZZ   # a specific version
    ```

    The update downloads the master and worker packages (several GB, which can take 20 minutes or more) and reinstalls the master's dependencies.
    It ends with a message that the worker must be updated manually — that is the next step. Then stop the instance again:

    ```bash
    $> cryosparcm stop
    ```

5. **Reinstall the worker.** The update left a new `cryosparc_worker.tar.gz` in `cryosparc_master`. Keep the old worker as `cryosparc_worker.orig` and install the new one:

    ```bash
    $> cd /tem/scratch/<GroupDir>/.cryosparc
    $> mv cryosparc_worker cryosparc_worker.orig
    $> cp cryosparc_master/cryosparc_worker.tar.gz .
    $> tar xfz cryosparc_worker.tar.gz
    $> cd cryosparc_worker
    $> eval $(cryosparcm env)
    $> ./install.sh --license $CRYOSPARC_LICENSE_ID
    ...
    ******* CRYOSPARC WORKER INSTALLATION COMPLETE *******************
    ```

    CryoSPARC 4.3 and later bring their own CUDA, so you do not need to give a CUDA path.

6. **Start the new version** and check it:

    ```bash
    $> cryosparcm start
    $> cryosparcm status
    ```

    Once everything works, you may delete `cryosparc_worker.orig` and the `.tar.gz` files to free space.
