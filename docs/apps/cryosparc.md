# CryoSPARC

CryoSPARC is the state-of-the-art platform used globally for obtaining 3D structural information from single-particle cryo-EM data. It enables automated, high-quality, high-throughput structure discovery of proteins, viruses, and molecular complexes for research and drug discovery.

!!! note

    At the time of writing (Jan. 2021), CryoSPARC unfortunately doesn't support installing **a single CryoSPARC instance**
    (web application, command core, and database) **for multiple users with full isolation and security of their project data**.
    
    A later CryoSPARC version may resolve this once the product is redesigned around the "Hub" concept (as mentioned in the CryoSPARC forum: 
    [https://discuss.cryosparc.com/t/use-linux-user-accounts/3480](https://discuss.cryosparc.com/t/use-linux-user-accounts/3480)). 
    
    In the meantime, each group must set up a completely isolated CryoSPARC instance independently within its own directory (/tem/scratch/<GroupDir>). This method relies on the UNIX system for security; it's more tedious to manage but gives stronger access restrictions for each user's dataset. 
    For your convenience, we're ready to install and set up a CryoSPARC instance using **administrative automation code on your behalf**.

## Prerequisites

CryoSPARC is free for academic use. 

For a completely isolated CryoSPARC instance, you need your own non-commercial CryoSPARC license key.

**Visit the CryoSPARC official site to request a license key, then e-mail the valid key to the GSDC TEM service administrator.**  

???+ info

    CryoSPARC offical site : [https://cryosparc.com](https://cryosparc.com)


!!! tip "Already have an instance on the al9 cluster?"

    Your instance's files are on the shared scratch storage, so you do not need a new installation.
    Stop it on the al9 login server and change its master host name as described in
    [FAQs — Moving a CryoSPARC instance from the al9 cluster to the new el9 cluster](../faqs/faq.md#moving-a-cryosparc-instance-from-the-al9-cluster-to-the-new-el9-cluster).
    Never run the same instance on both clusters at once.

## Getting a CryoSPARC instance 

CryoSPARC is a backend and frontend software system providing data processing and image analysis for single-particle cryo-EM, 
along with a browser-based user interface and command-line tools. It's composed of three major components: cryosparc_master, cryosparc_database, and cryosparc_worker.

* **cryosparc_master**
> Master processes (web app, API, database, scheduler, etc.) run together on one node (in our case, the tem-login01-el9.sdfarm.kr or tem-login02-el9.sdfarm.kr login node). These processes host HTML5-based web applications and spawn or submit jobs to a cluster scheduler (e.g., our PBS-based batch system).

* **cryosparc_worker**
> Worker processes can be spawned on any available worker node to perform the data processing and image analysis tasks pre-defined within CryoSPARC.

* **cryosparc_database**
> The CryoSPARC database is built on MongoDB, managing metadata for users' workflows, projects, jobs, backend clusters/workers, and users. 

### 1. (Admin) Install and setup a CryoSPARC instance

On your behalf, the GSDC administrator can run Ansible configuration automation scripts to install and set up a CryoSPARC instance, using a given valid license key.
The master, worker, and database sub-packages are installed during this automation and end up in __/tem/scratch/GroupDir/.cryosparc__ once setup finishes.
Setup includes registering both the cluster (lane/worker nodes) instance and the webapp's admin/normal user accounts. The whole process takes about 10 minutes. 

After installation, __/tem/scratch/GroupDir/.cryosparc__ has the following directory/file structure (on the node—tem-login01-el9.sdfarm.kr or tem-login02-el9.sdfarm.kr—where the CryoSPARC instance runs):
    
``` bash
$> cd /tem/scratch/<GroupDir>/.cryosparc
$> tree -L 1 ./
.
├─ cluster_info.json              ## cluster(lane) information to register    
├─ cluster_script.sh              ## PBS script template to submit jobs to worker cluster(lane)
├─ cryosparc_master               ## cryosparc_master package install path
├─ cryosparc_master.tar.gz
├─ cryosparc_worker               ## cryosparc_worker package install path
├─ cryosparc_worker.tar.gz
└─ cryosparc_database             ## cryosparc_database package install path
```

???+ warning 
  
    **DO NOT** delete or modify the CryoSPARC instance base directory, **/tem/scratch/GroupDir/.cryosparc**. 
    
    This directory contains the database. Deleting it will corrupt or lose all project, job, and workflow metadata.

The configuration scripts also implicitly add the CryoSPARC instance's binary path to the PATH environment variable.

```bash
tem-login0[1|2]-el9.sdfarm.kr $> cat /tem/home/<UserID>/.bashrc
...
# User specific aliases and functions
export PATH='/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/bin':$PATH
```

### 2. (User) Verifying installation

Master processes (web app, API, database, scheduler, etc.) start automatically during configuration automation. Users should verify that these master processes are working correctly on **tem-login01-el9.sdfarm.kr** or **tem-login02-el9.sdfarm.kr** as guided below.

#### **2.1. Checking environment variables for CryoSPARC instance**

Log in to **tem-login01-el9.sdfarm.kr** or **tem-login02-el9.sdfarm.kr** via SSH to check the status of the deployed CryoSPARC instance.
Run the `cryosparcm env` command on the node (tem-login01-el9.sdfarm.kr or tem-login02-el9.sdfarm.kr) where the CryoSPARC instance runs.

<!-- Real v5 output (tem-login01-el9, 2026-12-08); license ID, install path and port replaced, and the PATH / LD_LIBRARY_PATH entries that come from the user's own loaded modules shortened to "...". -->

```bash
$> cryosparcm env
export CONDA_DEFAULT_ENV=''
export CONDA_EXE=/tem/el9/system/miniconda3-py312_26.9.4-0/bin/conda
export CONDA_PREFIX=/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/.pixi/envs/master
export CONDA_PROMPT_MODIFIER=''
export CONDA_PYTHON_EXE=/tem/el9/system/miniconda3-py312_26.9.4-0/bin/python
export CONDA_SHLVL=0
export CRYOSPARC_BASE_PORT=39000
export CRYOSPARC_CLICK_WRAP=true
export CRYOSPARC_CLUSTER_JOB_MONITOR_INTERVAL=10
export CRYOSPARC_CLUSTER_JOB_MONITOR_MAX_RETRIES=1000000
export CRYOSPARC_DB_CONNECTION_TIMEOUT_MS=20000
export CRYOSPARC_DB_ENABLE_AUTH=true
export CRYOSPARC_DB_PATH=/tem/scratch/<GroupDir>/.cryosparc/cryosparc_database
export CRYOSPARC_DEVELOP=false
export CRYOSPARC_FORCE_HOSTNAME=false
export CRYOSPARC_FORCE_USER=false
export CRYOSPARC_INSECURE=true
export CRYOSPARC_LICENSE_ID=<license_key>
export CRYOSPARC_LICENSE_SERVER_ADDR=https://get.cryosparc.com
export CRYOSPARC_MASTER_HOSTNAME=tem-login01-el9.gsdc.internal
export CRYOSPARC_PROJECT_DIR_PREFIX=CS-
export CRYOSPARC_ROOT_DIR=/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master
export LD_LIBRARY_PATH=...
export LD_PRELOAD=/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/.pixi/envs/master/lib/libpython3.12.so
export PATH=/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/deps/external/mongodb/bin:/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/bin:/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/.pixi/envs/master/bin:...
export PYTHONPATH=/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master
```

This shows the environment variables set for the CryoSPARC instance. 

!!! note
    
    In particular, remember **CRYOSPARC_BASE_PORT** (39000 in this example), **the CryoSPARC web application's listening port**.

    You'll use this port number later to set up an SSH tunnel between your client and the cryosparc hosting node (**tem-login01-el9.sdfarm.kr** or **tem-login02-el9.sdfarm.kr**). 
    **Through this tunneled SSH connection, you can access the CryoSPARC instance's web UI.**    


#### **2.2. Checking the status of CryoSPARC instance**

On the node (tem-login01-el9.sdfarm.kr or tem-login02-el9.sdfarm.kr) where the CryoSPARC instance runs, the `cryosparcm status` command produces output like this:

Every process should be `RUNNING`. From CryoSPARC v5 the process list is different from v4: `command_core` and `command_rtp` are gone, and `api:N`, `cache` and `scheduler` appear instead.

<!-- `cryosparcm status` below is real v5 output (tem-login01-el9, 2026-12-08); the license ID, install path and port were replaced. -->

``` bash
$> cryosparcm status
───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
CryoSPARC System master node installed at
/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master
Current CryoSPARC version: v5.0.6
───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

CryoSPARC process status:

api:0                            RUNNING   pid 458950, uptime 0:00:39
api:1                            RUNNING   pid 458951, uptime 0:00:39
api:2                            RUNNING   pid 458952, uptime 0:00:39
app                              RUNNING   pid 458984, uptime 0:00:30
app_api                          RUNNING   pid 458996, uptime 0:00:29
cache                            RUNNING   pid 458933, uptime 0:00:48
command_vis                      RUNNING   pid 458981, uptime 0:00:32
database                         RUNNING   pid 458869, uptime 0:00:50
scheduler                        RUNNING   pid 458973, uptime 0:00:34

───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
✓ License is valid
───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────

global config variables:
export CRYOSPARC_LICENSE_ID="<license_key>"
export CRYOSPARC_MASTER_HOSTNAME="tem-login01-el9.gsdc.internal"
export CRYOSPARC_DB_PATH="/tem/scratch/<GroupDir>/.cryosparc/cryosparc_database"
export CRYOSPARC_BASE_PORT=39xxx
export CRYOSPARC_DB_CONNECTION_TIMEOUT_MS=20000
export CRYOSPARC_INSECURE=true
export CRYOSPARC_DB_ENABLE_AUTH=true
export CRYOSPARC_CLUSTER_JOB_MONITOR_INTERVAL=10
export CRYOSPARC_CLUSTER_JOB_MONITOR_MAX_RETRIES=1000000
export CRYOSPARC_PROJECT_DIR_PREFIX='CS-'
export CRYOSPARC_DEVELOP=false
export CRYOSPARC_CLICK_WRAP=true
```

## Launching CryoSPARC instance

We assume your network setup looks like this (the most common scenario):

``` bash
                internet
[ localhost ]==============[ firewall | tem-login0[1|2]-el9.sdfarm.kr ]
```

### For Linux/Mac users 

Use the following command to start an SSH tunnel exporting **CRYOSPARC_BASE_PORT** from **tem-login01-el9.sdfarm.kr** or **tem-login02-el9.sdfarm.kr** to your local client computer.

If your CryoSPARC instance is deployed/running on the **tem-login01-el9.sdfarm.kr** node:

```bash
localhost $> ssh -N -f -L localhost:39500:tem-login01-el9.gsdc.internal:<CRYOSPARC_BASE_PORT> -o Port=<ssh_port> <userid>@tem-login01-el9.sdfarm.kr
(<userID>@tem-login01-el9.sdfarm.kr) First Factor:
(<userID>@tem-login01-el9.sdfarm.kr) Second Factor:
```

???+ tip
    
    * 39500 port on localhost: assumes port 39500 is available on your localhost. Otherwise, use another available port.
    * -N: don't run a remote command. Useful for just forwarding ports.
    * -f: requests ssh to move to the background just before running the command.
    * -L [bind_address:]port:host:hostport


Otherwise, if the CryoSPARC instance is running on **tem-login02-el9.sdfarm.kr**:

```bash
localhost $> ssh -N -f -L localhost:39500:tem-login02-el9.gsdc.internal:<CRYOSPARC_BASE_PORT> -o Port=<ssh_port> <userid>@tem-login02-el9.sdfarm.kr
(<userID>@tem-login02-el9.sdfarm.kr) First Factor:
(<userID>@tem-login02-el9.sdfarm.kr) Second Factor:
```

???+ tip

    * 39500 port on localhost: assumes port 39500 is available on your localhost. Otherwise, use another available port.
    * -N: don't run a remote command. Useful for just forwarding ports.
    * -f: requests ssh to move to the background just before running the command.
    * -L [bind_address:]port:host:hostport


!!! note

    Run this 'ssh' command on **YOUR LOCAL PC/WORKSTATION** to create a secure tunnel between your local machine and the GSDC server (tem-login01-el9.sdfarm.kr or tem-login02-el9.sdfarm.kr): localhost:39500 <--> tem-login0[1|2]-el9.gsdc.internal:CRYOSPARC_BASE_PORT.

!!! note

    You can close the terminal window after running the above command, since 'ssh' runs in the background. The tunnel stays open.   

Now open your browser (Chrome/Firefox/Safari recommended) and go to [http://localhost:39500](http://localhost:39500). You should see the CryoSPARC login page.


### For Windows users 

#### Using MobaXterm

- Open `MobaXterm` application.
- `MobaXterm` -> `Tools` -> `MobaSSHTunnel (port forwarding)` : Open MobaSSHTunnel dialog box.
- `New SSH tunnel` : Set a forwarded port binding option and save the setting.
- Give the name to the saved port forwarding settings, and start the tunnel connection.

![mobaxterm-tunnel](../images/mobaxterm-tunnel-al9.jpg)

!!! note "Values for the el9 cluster"

    The screenshot above was taken on the al9 cluster, so its host names (`tem-[cs|ui]-al9.sdfarm`) differ from el9. Select **Local port forwarding** and fill in the fields as follows.
    Use the login node your CryoSPARC instance runs on: `tem-login01-el9` or `tem-login02-el9`.

    | Field | Value |
    |-------|-------|
    | **My computer with MobaXterm**: Forwarded port | `39500` (or another free port on your computer) |
    | **SSH server**: host | `tem-login01-el9.sdfarm.kr` or `tem-login02-el9.sdfarm.kr` |
    | **SSH server**: user | `<UserID>` |
    | **SSH server**: port | `<ssh_port>` (given in your account approval notice) |
    | **Remote server**: host | `tem-login01-el9.gsdc.internal` or `tem-login02-el9.gsdc.internal` |
    | **Remote server**: port | your **CRYOSPARC_BASE_PORT** |

    Note the two host names: the SSH server is the external login address (`*.sdfarm.kr`), while the remote server is the same node's internal name (`*.gsdc.internal`).

Now open your browser (Chrome/Firefox/Safari recommended) and go to [http://localhost:39500](http://localhost:39500). You should see the CryoSPARC login page.

#### Using Putty

- Open `PuTTy Configuration` dialog box.
- `PuTTy Configuration` -> `Session` : Load a SSH session to connect tem-login0[1|2]-el9.sdfarm.kr login node with the known `<ssh_port>`.
- `PuTTy Configuration` -> `Connection` -> `SSH` -> `Tunnels` : Set a forwarded port binding option and add the entry.

![putty-tunnel](../images/putty-tunnel-al9.jpg)

!!! note "Values for the el9 cluster"

    The screenshot above was taken on the al9 cluster, so its host names (`tem-[cs|ui]-al9.sdfarm.kr`) differ from el9. Fill in the fields as follows.
    Use the login node your CryoSPARC instance runs on: `tem-login01-el9` or `tem-login02-el9`.

    | Screen | Field | Value |
    |--------|-------|-------|
    | **Session** | Host Name (or IP address) | `tem-login01-el9.sdfarm.kr` or `tem-login02-el9.sdfarm.kr` |
    | **Session** | Port | `<ssh_port>` (given in your account approval notice) |
    | **Session** | Connection type | `SSH` |
    | **Connection → SSH → Tunnels** | Source port | `39500` (or another free port on your computer) |
    | **Connection → SSH → Tunnels** | Destination | `tem-login01-el9.gsdc.internal:<CRYOSPARC_BASE_PORT>` or `tem-login02-el9.gsdc.internal:<CRYOSPARC_BASE_PORT>` |
    | **Connection → SSH → Tunnels** | Options | `Local`, `Auto` — then click **Add** |

    After **Add**, the forwarded ports list shows `L39500  tem-login0N-el9.gsdc.internal:<CRYOSPARC_BASE_PORT>`. Save the session, then click **Open** and log in with your password and OTP.

    Note the two host names: the session host is the external login address (`*.sdfarm.kr`), while the tunnel destination is the same node's internal name (`*.gsdc.internal`).

Now open your browser (Chrome/Firefox/Safari recommended) and go to [http://localhost:39500](http://localhost:39500). 
You should see the CryoSPARC login page.

## Exploring CryoSPARC web apps

### CryoSPARC login

The group's representative user is notified of the CryoSPARC admin ID (e-mail) and password once installation and setup finish.
With this e-mail and password, users can log in to the CryoSPARC web interface. 

![cryosparc-login](../images/cryosparc-login.png)


### CryoSPARC dashboard

![cryosparc-dashboard](../images/cryosparc-dashboard.png)


### CryoSPARC project

![cryosparc-project](../images/cryosparc-project.png)


### CryoSPARC lane information

Jobs sent to the `TEM-FARM` lane run on the el9 cluster's `cpuQ` (no GPU) or `gpuQ`. On most GPU nodes one GPU is a 48GB MIG instance,
and a CryoSPARC job can use only one MIG instance — set **Number of GPUs to parallelize** to 1 (see [Batch Queues — MIG](../batch/queue.md#mig-multi-instance-gpu)).

![cryosparc-cluster](../images/cryosparc_lane_info.png)

???+ note

    For details on the CryoSPARC interface and usage, see CryoSPARC's official documentation: [https://guide.cryosparc.com/application-guide-v4.0+/a-tour-of-the-cryosparc-interface](https://guide.cryosparc.com/application-guide-v4.0+/a-tour-of-the-cryosparc-interface) 

## Adjusting memory requirements of CryoSPARC jobs

To increase or decrease memory requirements by adjusting the `ram_gb_multiplier` variable defined in the cluster submission script, see [https://guide.cryosparc.com/setup-configuration-and-management/software-system-guides/guide-configuring-custom-variables-for-cluster-job-submission-scripts](https://guide.cryosparc.com/setup-configuration-and-management/software-system-guides/guide-configuring-custom-variables-for-cluster-job-submission-scripts).


This custom variable can generally be configured at the CryoSPARC instance level, the target-lane level, or the job level.

## Tutorial on processing T20S

See CryoSPARC's webpage for the T20S processing tutorial: [https://guide.cryosparc.com/processing-data/get-started-with-cryosparc-introductory-tutorial](https://guide.cryosparc.com/processing-data/get-started-with-cryosparc-introductory-tutorial)


  