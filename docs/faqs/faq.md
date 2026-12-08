# FAQs

## **Accounts/Password/OTP**

#### **Resolving the IPA command error when getting OTP?**

??? note "(OTP) How to resolve the IPA command error when getting OTP?"

    This error occurs when the credentials issued by your authentication system, valid for one day, expire or become invalid. Here's how to resolve it. 
    
    Open your login terminal and run the following command to obtain new credentials.
    
    ```bash
    $> kinit
    Password for [UserID]@SDFARM.KR: (Enter your password)
    ```

    Enter your password and press Enter to generate new credentials. Then re-run the `ipa otptoken-add` command; it should now execute without errors, using the newly generated credentials.

#### **Resolving "Unable to display QR code" error?**

??? note "(OTP) How to resolve 'Unable to display QR code' error?"

    When connecting to the GSDC login server from a lab workstation/desktop using GNOME Terminal on Linux (e.g., Ubuntu), running the `ipa otptoken-add` command produces the message `ipa: WARNING: Unable to display QR code using the configured output encoding. Please use the token URI to configure your OTP device`.

    To resolve this, force the ipa tool's internal Python QR code package to use a supported locale with the following command:
    
    ```bash
    $> LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 ipa otptoken-add --algo=sha512
    ```

#### **Releasing terminal's screen lock?**

??? note "(LOCK) How to release the tmux session lock"

    On the login and data transfer nodes your SSH session runs inside tmux, which locks the session after 30 minutes without input
    (or immediately with `Ctrl-b` then `X`). A locked session shows a prompt like:

    ```bash
    This tty (pts/1) is not a virtual console.

    The pts/1 is now locked by [UserID].
    Password: 
    ```

    Type your login password to unlock it. The programs in the session keep running while it is locked.
    See [Utilities — TMUX](../service/util.md#session-lock) for details.

    <!-- TODO(el9): confirm whether OTP accounts must also enter the OTP code here (automation-9 PLAN M5-11). -->

#### **Changing password after the password expiration (or reset)**

??? note "(PASSWORD) How to change password after expiration (or reset)"

    Once your password has expired (or been reset), logging in with the original (or reset) password prompts you to change it, as shown below:

    ```bash
    $> ssh -o Port=<port> UserID@Login-Server

    -- WARNING -- 
    This system is for the use of authorized users only. Individuals using this computer system without authority or in excess of their authority 
    are subject to having all their activities on this system monitored and recorded by system personnel. Anyone using this system expressly consents to 
    such monitoring and is advised that if such monitoring reveals possible evidence of criminal activity, system personnel may provide the evidence of 
    such monitoring to law enforcement officials.

    First Factor: {original_password} or {initialized_password}
    Second Factor: {your_OTP}
    Password expired. Change your password now.
    
    First Factor (Current Password): {original_password} or {initialized_password}
    Second Factor: {your_OTP} **`Must wait for the OTP token refreshed`**
    
    New password: {your_new_password}
    Retype new password: {confirm_your_new_password}
    ```

    * __CAUTION__
    
    During the password change process, you'll need to enter your OTP (One-Time Password) twice. Each 6-digit OTP from Google Authenticator can only be used once, as shown by the blue circular timer indicating its valid period.
    So before entering your OTP the second time, wait until the current one expires and a new one is generated.    



## **SSH Login/Terminal**

#### **Releasing the account lock?**

??? note "(LOCK) How to release the GSDC account lock?"

    Two separate protections apply on the login and data transfer nodes:

    * **Account lock** : five failed login attempts (password or OTP) within 15 minutes lock your account on that node.
      The lock is released automatically after **10 minutes** — wait, then log in again with the correct password and a fresh OTP code.
    * **Address block** : repeated failed logins from the same network address within an hour block that address.
      A blocked address stays blocked until an administrator releases it; the connection is refused or times out before any password prompt appears.

    If you still cannot log in after 10 minutes, or the connection is refused before the password prompt, submit a technical support ticket on the GSDC DigitalHub Portal.
    Include your UserID, the login node you tried, and your public IP address.
    
    __[GSDC DigitalHub Portal](https://portal.gsdc.kr)__ : __Technical Support__ -> __Contact Support__

## **X11 Forwarding**

## **SSH Tunnelling**

## **Data Transfer**

## **Module Environment (LMOD)**

#### **"module avail" can't find some modules. What do I do?**

??? note "'module avail' can't find some modules. What do I do?"

    You may have an out-of-date cache. Try running:

    ```bash
    $> module --ignore_cache avail
    ```

    If this command finds it, you have an old personal Lmod spider cache. Remove it with:

    ```bash
    $> rm -rf ~/.cache/lmod
    $> module avail
    ```

## **Batch Jobs (PBSPro)**

#### **Job killed for exceeding its memory limit**

??? note "My job ended unexpectedly. How do I know whether it ran out of memory, and how much memory should I request?"

    Every batch job runs under the memory limit you request (`mem=` in the `select` statement, or the value CryoSPARC fills in for you). When a job's memory usage reaches that limit, **PBSPro terminates the job immediately**. The computation done so far is lost, and resubmitting the job with the same request will fail the same way.

    This is one of the most common causes of failed jobs on the TEM cluster, so please check it first when a job ends unexpectedly.

    **1. Check whether the job was killed for memory**

    * **CryoSPARC jobs** : open `cluster.err` in the job directory (e.g., `<project directory>/J71/cluster.err`). The cluster submission script writes the job's error output there. If the job was killed for memory, you will see a line similar to:

        ```pre
        =>> PBS: job killed: mem 335544540kb exceeded limit 335544320kb
        ```

        ```bash
        $> tail <project directory>/J71/cluster.err
        ```

    * **Any job** : for jobs that finished within about the last two weeks, compare the memory actually used with the memory requested:

        ```bash
        $> qstat -xf <job ID> | grep -E "resources_used.mem|Resource_List.mem|Exit_status"
        ```

        If `resources_used.mem` equals `Resource_List.mem` and `Exit_status = -27`, the job was terminated because it reached its memory limit.

    **2. Find out how much memory your job actually needs**

    While a job is running, run `cluster.monitor` on a login node. It shows each job's host memory as **used / requested**, so you can see how close the job is to its limit (see [cluster.monitor](../service/util.md#clustermonitor)).

    ```bash
    $> cluster.monitor
    ```

    For jobs that completed successfully, `resources_used.mem` from `qstat -xf` (above) shows how much memory they used.

    **3. Set the memory request**

    * **Job scripts** : set `mem=` in the `select` statement, e.g. `#PBS -l select=1:ncpus=4:ngpus=1:mem=128GB` (see [PBS Job Scripts](../batch/jobscripts.md)).
    * **CryoSPARC** : adjust the `ram_gb_multiplier` custom variable defined in the cluster submission script. It can be set at the instance, lane, or job level (see [CryoSPARC](../apps/cryosparc.md)).

    We recommend requesting the memory your job actually uses **plus a margin of about 10–20%**. Requesting far more than needed makes other users' jobs wait longer.

    !!! tip "If even a very large request fails"
        A single compute node can provide only a limited amount of memory (see [Batch Queues](../batch/queue.md) for each node's limit). If your job still fails near that limit, raising the request further will not help. Reduce the job's memory footprint instead, for example by downsampling (Fourier cropping) particle images or splitting the dataset into smaller jobs.

    The memory a job needs depends on your data and settings, so the operations team cannot set it for you. If you are unsure, contact the administrator with the job ID.

## **CryoSPARC**

#### **Moving a CryoSPARC instance from the al9 cluster to the new el9 cluster?**

??? note "How to move a CryoSPARC instance from the al9 login servers to the new el9 login servers?"

    <!-- TODO(el9): confirm the migration policy with the operations team before publishing — who runs it (admin automation `cryosparc_master_hostname.yml` or the group), whether the instance must first be upgraded to the el9 target version (5.0.7), and whether the worker needs reinstalling for the Blackwell GPUs. The steps below are a draft. -->

    CryoSPARC instances live in your group's scratch directory (`/tem/scratch/<GroupDir>/.cryosparc`), which both clusters share.
    The master daemons, however, run on one login node, and the jobs go to that cluster's batch system.
    To use the new cluster, the instance's **master host name** must point to a new login server.

    !!! danger "Never run the same instance on both clusters"
        An instance has one database. Starting it on an el9 login server while it is still running on an al9 login server
        can corrupt the database. Always stop it on the old server first.

    === "Old al9 login servers (config.sh)"
        ``` yaml
        ...
        export CRYOSPARC_MASTER_HOSTNAME="tem-ui-al9.gsdc.internal"
        ...
        ```
        or
        ``` yaml
        ...
        export CRYOSPARC_MASTER_HOSTNAME="tem-cs-al9.gsdc.internal"
        ...
        ```
    === "New el9 login servers (config.sh)"
        ``` yaml
        ...
        export CRYOSPARC_MASTER_HOSTNAME="tem-login01-el9.gsdc.internal"
        ...
        ```
        or
        ``` yaml
        ...
        export CRYOSPARC_MASTER_HOSTNAME="tem-login02-el9.gsdc.internal"
        ...
        ```

    1. Log in to the old login server (__`tem-ui-al9.sdfarm.kr`__ or __`tem-cs-al9.sdfarm.kr`__) where your cryosparc master runs, using the group's representative account, and stop the daemons.
        Make sure no cryosparc process of that account is left.
        ```bash
        $> cryosparcm stop
        $> pgrep -u $USER -af cryosparc
        ```
    2. Log in to the new login server (__`tem-login01-el9.sdfarm.kr`__ or __`tem-login02-el9.sdfarm.kr`__) using the same account. Edit `/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/config.sh` and set `CRYOSPARC_MASTER_HOSTNAME` to that server's name (see the code block above).
    3. Start cryosparc and check its status.
        ```bash
        $> cryosparcm start
        $> cryosparcm status
        ```

    From CryoSPARC v5, `cryosparcm` refuses to run when `CRYOSPARC_MASTER_HOSTNAME` does not match the node you are on, so the name in `config.sh` must be the login server you start it from.

!!! info "Migrating from the old SL7 (Torque) cluster"
    Instances that still use the SL7-era `TEM-FARM` lane (Torque `#PBS -l nodes=...` syntax) must first be migrated as described in the
    [al9 guide](https://tem-docs.readthedocs.io/en/al9/faqs/faq/#migrating-cryosparcs-tem-farm-lane-from-old-sl7-to-new-al9-based-cluster).

#### **Resolving the problems on starting and/or restarting CryoSPARC daemons?**

??? note "How to resolve the problems on starting and/or restarting CryoSPARC daemons?"

    First, make sure all cryosparc-related processes—supervisord, mongod, command_core, command_vis, command_rtp, webapp, app, liveapp—have terminated successfully on the CryoSPARC master host. If necessary, kill any zombie processes.

    ``` bash
    $> cryosparcm stop
    CryoSPARC is running.
    Stopping cryoSPARC
    app: stopped
    app_api: stopped
    command_core: stopped
    command_rtp: stopped
    command_vis: stopped
    Shut down
    ```

    After stopping cryosparc, use the following commands to check for and kill any running zombie processes. Replace `<AccountName>` with the representative account. 

    ``` bash
    $> ps aux | grep <AccountName> | grep cryosparc
    $> ps aux | grep <AccountName> | grep -E "cryosparc|node" | awk '{print $2}' | xargs -I{} kill -9 {}
    ```

    Second, find your own cryosparc Unix socket files in the `/tmp` directory, and delete them with `rm` if present.

    ``` bash
    $> cd /tmp
    $> ls -al | grep <AccountName> | grep sock
    srwx------.  1 userid  userid  0 Jun 24 16:39 cryosparc-supervisor-6276.sock
    srwx------.  1 userid  userid  0 Jun 24 16:39 mongodb-39000.sock
    $> rm cryosparc-supervisor-6276.sock
    $> rm mongodb-39000.sock
    ```

    Then start your cryosparc instance.

    ``` bash
    $> cryosparcm start
    Starting CryoSPARC System master process...
    CryoSPARC is not already running.
    configuring database...
        configuration complete
    database: started
    database OK
    command_core: started
        command_core connection succeeded
        command_core startup successful
    command_vis: started
    command_rtp: started
        command_rtp connection succeeded
        command_rtp startup successful
    app: started
    app_api: started
    -----------------------------------------------------
    ...
    Startup can take several minutes. Point your browser to the address
    and refresh until you see the CryoSPARC web interface.
    ```

#### **Upgrading (or Downgrading) to the specific version of cryosparc softwares?**

??? note "How to upgrade (or downgrade) to the specific version of cryosparc softwares?"

    The following steps summarize the procedure for updating cryosparc's master and worker software. For more details, see [https://guide.cryosparc.com/setup-configuration-and-management/software-updates](https://guide.cryosparc.com/setup-configuration-and-management/software-updates).

    1. Check for updates

        Log in via SSH to the __`tem-login01-el9.sdfarm.kr`__ or __`tem-login02-el9.sdfarm.kr`__ server where the cryosparc master is running. 
        Then run the command below to check for available updates.

        ``` bash
        userid@tem-login0[1|2]-el9 $> cryosparcm update --check
        CryoSPARC current version v4.5.3
            update starting on Wed Apr 23 05:35:33 PM KST 2025

        current version v4.5.3
            new version v4.7.0

        Update available!
        ```

        You can also use the `cryosparcm update --list` command to get a full list of available versions.

        ``` bash
        userid@tem-login0[1|2]-el9 $> cryosparcm update --list
        CryoSPARC current version v4.5.3
                update starting on Wed Apr 23 05:41:22 PM KST 2025

        Available versions:

        v2.15.0
        v3.0.0
        v3.0.1
        v3.1.0
        v3.2.0
        v3.3.0
        v3.3.1
        v3.3.2
        v3.4.0
        v4.0.0
        v4.0.1
        v4.0.2
        v4.0.3
        v4.0.4
        v4.1.0
        v4.1.1
        v4.1.2
        v4.2.0
        v4.2.1
        v4.3.0
        v4.3.1
        v4.4.0
        v4.4.1
        v4.5.0
        v4.5.1
        v4.5.2
        v4.5.3
        v4.6.0
        v4.6.1
        v4.6.2
        v4.7.0

        To install a specific version, use
            $ cryosparcm update --version=vXX.YY.ZZ[-branchname]
        ```


    2. Before you update: complete or kill running jobs

        Before updating the cryosparc software, wait for all running cryosparc jobs to complete (or kill them). Also confirm that all cryosparc-related processes (supervisord, mongod, command_core, command_vis, command_rtp, webapp, app, liveapp) have terminated successfully.

        ``` bash
        userid@tem-login0[1|2]-el9 $> cryosparcm stop

        CryoSPARC is running.
        Stopping cryoSPARC
        app: stopped
        command_core: stopped
        command_rtp: stopped
        command_vis: stopped
        liveapp: stopped
        webapp: stopped
        database: stopped
        Shut down

        userid@tem-login0[1|2]-el9 $>  ps aux | grep <userid> | grep cryosparc
        userid    2449  0.0  0.0 152792 17480 ?        Ss   Jun24   0:18 python /tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/deps/anaconda/envs/cryosparc_master_env/bin/supervisord -c /tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/supervisord.conf
        userid    2472  1.2  0.0 1429268 57412 ?       Sl   Jun24  13:19 mongod --dbpath /tem/scratch/<GroupDir>/.cryosparc/cryosparc_database --port 
        userid    2900  0.2  0.0 860572 83028 ?        Sl   Jun24   2:23 python -c import cryosparc_command.command_core as serv; serv.start
        userid    4332  0.1  0.1 854192 236396 ?       Sl   Jun24   1:53 python -c import cryosparc_command.command_vis as serv; serv.start
        userid    4378  0.4  0.0 1190536 196316 ?      Sl   Jun24   4:59 python -c import cryosparc_command.command_rtp as serv; serv.start
        userid    5586  0.1  0.0 1331136 116972 ?      Sl   Jun24   1:17 /tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/cryosparc_webapp/nodejs/bin/node ./bundle/main.js
        userid    5625  0.1  0.0 1049868 97640 ?       Sl   Jun24   1:22 /tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/cryosparc_app/nodejs/bin/node ./bundle/main.js
        userid    5690  0.2  0.0 1326136 81432 ?       Sl   Jun24   2:12 /tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/cryosparc_liveapp/nodejs/bin/node ./bundle/main.js

        userid@tem-login0[1|2]-el9 $> ps aux | grep <userid> | grep -E "cryosparc|node" | awk '{print $2}' | xargs -I{} kill -9 {}
        ```

        Find your own cryosparc Unix socket files in the /tmp directory, and delete them with the rm command if present.

        ``` bash
        userid@tem-login0[1|2]-el9 $> cd /tmp
        userid@tem-login0[1|2]-el9 $> ls -al | grep <userid> | grep sock

        srwx------.  1 userid       userid          0 Jun 24 16:39 cryosparc-supervisor-627a9991e2f2f069094732dfd78d1696.sock
        srwx------.  1 userid       userid          0 Jun 24 16:39 mongodb-39031.sock

        userid@tem-login0[1|2]-el9 $> rm cryosparc-supervisor-627a9991e2f2f069094732dfd78d1696.sock
        userid@tem-login0[1|2]-el9 $> rm mongodb-39031.sock
        ```

    3. Back up cryosparc databases
   
        We also strongly recommend backing up your database as described below.

        ``` bash
        userid@tem-login0[1|2]-el9 $> cryosparcm backup

        Backing up to /tem/scratch/<GroupDir>/.cryosparc/cryosparc_database/backup/cryosparc_backup_2021_04_20_15h00.archive

        CryoSPARC is not already running.

        Starting the database in case it's not already running.
        database: started

        Executing mongodump.

        2021-04-20T15:00:42.606+0900    writing admin.system.version to archive '/tem/scratch/<GroupDir>/.cryosparc/cryosparc_database/backup/cryosparc_backup_2021_04_20_15h00.archive'
        2021-04-20T15:00:42.608+0900    done dumping admin.system.version (1 document)
        2021-04-20T15:00:42.609+0900    writing meteor.events to archive '/tem/scratch/<GroupDir>/.cryosparc/cryosparc_database/backup/cryosparc_backup_2021_04_20_15h00.archive'
        2021-04-20T15:00:42.617+0900    writing meteor.fs.files to archive '/tem/scratch/<GroupDir>/.cryosparc/cryosparc_database/backup/cryosparc_backup_2021_04_20_15h00.archive'
        2021-04-20T15:00:42.617+0900    writing meteor.notifications to archive '/tem/scratch/<GroupDir>/.cryosparc/cryosparc_database/backup/cryosparc_backup_2021_04_20_15h00.archive'
        2021-04-20T15:00:42.618+0900    writing meteor.fs.chunks to archive '/tem/scratch/<GroupDir>/.cryosparc/cryosparc_database/backup/cryosparc_backup_2021_04_20_15h00.archive'
        2021-04-20T15:00:42.661+0900    done dumping meteor.notifications (315 documents)

        ... (omit)

        2021-04-20T15:00:42.751+0900    done dumping meteor.file_index (0 documents)
        2021-04-20T15:00:42.755+0900    done dumping meteor.exposures (0 documents)
        2021-04-20T15:00:42.770+0900    done dumping meteor.events (25676 documents)
        2021-04-20T15:00:53.903+0900    [########################]  meteor.fs.chunks  8386/8386  (100.0%)
        2021-04-20T15:00:53.905+0900    done dumping meteor.fs.chunks (8386 documents)

        Complete!
        ```

        After backing up your cryosparc database, check the status of the cryosparc daemons and stop them again.

        ``` bash
        userid@tem-login0[1|2]-el9 $> cryosparcm status
        userid@tem-login0[1|2]-el9 $> cryosparcm stop
        ```

    4. Cryosparc master updates

        To begin automatic master updates to the newest available version of cryosparc, run

        ``` bash
        userid@tem-login0[1|2]-el9$> cryosparcm update

        CryoSPARC current version v4.3.0
                update starting on Tue Apr 20 15:36:12 KST 2025

        No version specified - updating to latest version.

        =============================
        Updating to version v4.5.3.
        =============================
        CryoSPARC is not already running.
        If you would like to restart, use cryosparcm restart
        Removing previous downloads...
        Downloading master update...
        % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                        Dload  Upload   Total   Spent    Left  Speed
        0     0    0     0    0     0      0      0 --:--:--  0:00:02 --:--:--     0
        100  785M  100  785M    0     0  2072k      0  0:06:27  0:06:27 --:--:-- 3897k
        Downloading worker update...
        % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                        Dload  Upload   Total   Spent    Left  Speed
        0     0    0     0    0     0      0      0 --:--:--  0:00:02 --:--:--     0
        100 1807M  100 1807M    0     0  2312k      0  0:13:20  0:13:20 --:--:-- 7988k
        Done.

        Update will now be applied to the master installation,
        followed by worker installations on other nodes.

        Deleting old files...
        Extracting...
        Done.

        ===================================================
        Installing latest master dependencies.
        ===================================================

        Checking dependencies...
        Dependencies for python have changed - reinstalling...
        ------------------------------------------------------------------------

        Installing anaconda python...
        ------------------------------------------------------------------------
        PREFIX=/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/deps/anaconda
        Unpacking payload ...

        Solving environment: done

        ## Package Plan ##

        environment location: /tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/deps/anaconda

        added / updated specs:
            - _libgcc_mutex==0.1=main
            - ca-certificates==2020.1.1=0
            - certifi==2020.4.5.1=py37_0
            - cffi==1.14.0=py37he30daa8_1
            - chardet==3.0.4=py37_1003
            - conda-package-handling==1.6.1=py37h7b6447c_0
            - conda==4.8.3=py37_0
            - cryptography==2.9.2=py37h1ba5d50_0
            - idna==2.9=py_1
            - ld_impl_linux-64==2.33.1=h53a641e_7
            - libedit==3.1.20181209=hc058e9b_0
            - libffi==3.3=he6710b0_1
            - libgcc-ng==9.1.0=hdf63c60_0
            - libstdcxx-ng==9.1.0=hdf63c60_0
            - ncurses==6.2=he6710b0_1
            - openssl==1.1.1g=h7b6447c_0
            - pip==20.0.2=py37_3
            - pycosat==0.6.3=py37h7b6447c_0
            - pycparser==2.20=py_0
            - pyopenssl==19.1.0=py37_0
            - pysocks==1.7.1=py37_0
            - python==3.7.7=hcff3b4d_5
            - readline==8.0=h7b6447c_0
            - requests==2.23.0=py37_0
            - ruamel_yaml==0.15.87=py37h7b6447c_0
            - setuptools==46.4.0=py37_0
            - six==1.14.0=py37_0
            - sqlite==3.31.1=h62c20be_1
            - tk==8.6.8=hbc83047_0
            - tqdm==4.46.0=py_0
            - urllib3==1.25.8=py37_0
            - wheel==0.34.2=py37_0
            - xz==5.2.5=h7b6447c_0
            - yaml==0.1.7=had09818_2
            - zlib==1.2.11=h7b6447c_3


        The following NEW packages will be INSTALLED:

        _libgcc_mutex      pkgs/main/linux-64::_libgcc_mutex-0.1-main
        ca-certificates    pkgs/main/linux-64::ca-certificates-2020.1.1-0
        certifi            pkgs/main/linux-64::certifi-2020.4.5.1-py37_0
        cffi               pkgs/main/linux-64::cffi-1.14.0-py37he30daa8_1
        chardet            pkgs/main/linux-64::chardet-3.0.4-py37_1003
        conda              pkgs/main/linux-64::conda-4.8.3-py37_0
        conda-package-han~ pkgs/main/linux-64::conda-package-handling-1.6.1-py37h7b6447c_0
        cryptography       pkgs/main/linux-64::cryptography-2.9.2-py37h1ba5d50_0
        idna               pkgs/main/noarch::idna-2.9-py_1
        ld_impl_linux-64   pkgs/main/linux-64::ld_impl_linux-64-2.33.1-h53a641e_7
        libedit            pkgs/main/linux-64::libedit-3.1.20181209-hc058e9b_0
        libffi             pkgs/main/linux-64::libffi-3.3-he6710b0_1
        libgcc-ng          pkgs/main/linux-64::libgcc-ng-9.1.0-hdf63c60_0
        libstdcxx-ng       pkgs/main/linux-64::libstdcxx-ng-9.1.0-hdf63c60_0
        ncurses            pkgs/main/linux-64::ncurses-6.2-he6710b0_1
        openssl            pkgs/main/linux-64::openssl-1.1.1g-h7b6447c_0
        pip                pkgs/main/linux-64::pip-20.0.2-py37_3
        pycosat            pkgs/main/linux-64::pycosat-0.6.3-py37h7b6447c_0
        pycparser          pkgs/main/noarch::pycparser-2.20-py_0
        pyopenssl          pkgs/main/linux-64::pyopenssl-19.1.0-py37_0
        pysocks            pkgs/main/linux-64::pysocks-1.7.1-py37_0
        python             pkgs/main/linux-64::python-3.7.7-hcff3b4d_5
        readline           pkgs/main/linux-64::readline-8.0-h7b6447c_0
        requests           pkgs/main/linux-64::requests-2.23.0-py37_0
        ruamel_yaml        pkgs/main/linux-64::ruamel_yaml-0.15.87-py37h7b6447c_0
        setuptools         pkgs/main/linux-64::setuptools-46.4.0-py37_0
        six                pkgs/main/linux-64::six-1.14.0-py37_0
        sqlite             pkgs/main/linux-64::sqlite-3.31.1-h62c20be_1
        tk                 pkgs/main/linux-64::tk-8.6.8-hbc83047_0
        tqdm               pkgs/main/noarch::tqdm-4.46.0-py_0
        urllib3            pkgs/main/linux-64::urllib3-1.25.8-py37_0
        wheel              pkgs/main/linux-64::wheel-0.34.2-py37_0
        xz                 pkgs/main/linux-64::xz-5.2.5-h7b6447c_0
        yaml               pkgs/main/linux-64::yaml-0.1.7-had09818_2
        zlib               pkgs/main/linux-64::zlib-1.2.11-h7b6447c_3


        Preparing transaction: done
        Executing transaction: done
        installation finished.
        ------------------------------------------------------------------------
            Done.
            anaconda python installation successful.
        ------------------------------------------------------------------------
        Extracting all conda packages...
        ------------------------------------------------------------------------
        ............................................................................
        ------------------------------------------------------------------------
            Done.
            conda packages installation successful.
        ------------------------------------------------------------------------
        Main dependency installation completed. Continuing...
        ------------------------------------------------------------------------
        Completed.
        Currently checking hash for mongodb
        Dependencies for mongodb have not changed.
        Completed dependency check.

        ===================================================
        Successfully updated master to version v4.5.3.
        ---
        Starting cryoSPARC System master process..
        CryoSPARC is not already running.
        database: started
        command_core: started
            command_core connection succeeded
            command_core startup successful
        command_vis: started
        command_rtp: started
            command_rtp connection succeeded
            command_rtp startup successful
        webapp: started
        app: started
        liveapp: started
        -----------------------------------------------------

        CryoSPARC master started.
        ...
        Startup can take several minutes. Point your browser to the address
        and refresh until you see the cryoSPARC web interface.

        ===================================================
        Now updating worker nodes.
        ===================================================

        All workers:
        ---------------------------------------------------
        Done updating all worker nodes.
        If any nodes failed to update, you can manually update them.
        Cluster worker installations must be manually updated.

        To update manually, copy the cryosparc_worker.tar.gz file into the
        cryosparc worker installation directory, and then run
            $ bin/cryosparcw update
        from inside the worker installation directory.
        ```

        Or update the master to a specific version.

        ``` bash
        userid@tem-login0[1|2]-el9 $> cryosparcm update --version=vXX.YY.ZZ
        ```

        After updating the master, check the status of the cryosparc daemons and stop them again so you can reinstall the worker software.

        ``` bash
        userid@tem-login0[1|2]-el9 $> cryosparcm status
        userid@tem-login0[1|2]-el9 $> cryosparcm stop
        ```
        
    5. Cryosparc worker updates

        Since our cryosparc instances use a clustered installation, the worker must be updated manually. Let's install all the cryosparc worker software fresh.

        If you successfully updated the cryosparc master software above, you'll find the __`cryosparc_worker.tar.gz`__ tarball in the __`/tem/scratch/<GroupDir>/.cryosparc/cryosparc_master`__ directory.

        ``` bash
        userid@tem-login0[1|2]-el9 $> cd /tem/scratch/<GroupDir>/.cryosparc/cryosparc_master
        userid@tem-login0[1|2]-el9 $> ls -al *.tar.gz
        -rw-r-----. 1 userid userid  823226956 Apr 20 15:42 cryosparc_master.tar.gz
        -rw-r-----. 1 userid userid 1895278500 Apr 20 15:56 cryosparc_worker.tar.gz
        ```

        First, rename the previous worker directory by adding a `.orig` suffix, then copy and extract the new worker tarball into the `.cryosparc` directory.

        If your master installation directory is "cryosparc_master", use these commands.

        ``` bash
        userid@tem-login0[1|2]-el9 $> cd /tem/scratch/<GroupDir>/.cryosparc
        userid@tem-login0[1|2]-el9 $> mv cryosparc_worker cryosparc_worker.orig
        userid@tem-login0[1|2]-el9 $> cp /tem/scratch/<GroupDir>/.cryosparc/cryosparc_master/cryosparc_worker.tar.gz /tem/scratch/<GroupDir>/.cryosparc
        userid@tem-login0[1|2]-el9 $> tar xvfz cryosparc_worker.tar.gz
        ```

        Then reinstall all the cryosparc worker software with the following (note that cryosparc 4.3.0+ has a self-contained CUDA SDK, so you don't need to select a CUDA host directory path when installing the worker):

        ``` bash
        userid@tem-login0[1|2]-el9 $> cd /tem/scratch/<GroupDir>/.cryosparc/cryosparc_worker
        userid@tem-login0[1|2]-el9 $> eval $(cryosparcm env)
        userid@tem-login0[1|2]-el9 $> ./install.sh --license $CRYOSPARC_LICENSE_ID
        ******* CRYOSPARC SYSTEM: WORKER INSTALLER ***********************

        Installation Settings:
        License ID              : xxxxxxxxxxxx
        Root Directory          : /tem/scratch/<GroupDir>/.cryosparc/cryosparc_worker
        Standalone Installation : false
        Version                 : v4.5.3

        ******************************************************************

        CUDA check..
        Found nvidia-smi at /bin/nvidia-smi

        CUDA Path was provided as /usr/local/cuda-11.8
        Checking CUDA installation...
        Found nvcc at /usr/local/cuda-11.8/bin/nvcc
        The above cuda installation will be used but can be changed later.

        ******************************************************************

        Setting up hard-coded config.sh environment variables

        ******************************************************************

        Installing all dependencies.

        Warning: conda environment not found; this indicates that a cryoSPARC installation is either incomplete or in progress
        Checking dependencies...
        Dependencies for python have changed - reinstalling...
        ------------------------------------------------------------------------
        Installing anaconda python...
        ------------------------------------------------------------------------
        PREFIX=/tem/scratch/<GroupDir>/.cryosparc/cryosparc_worker/deps/anaconda
        Unpacking payload ...

        Solving environment: done

        ## Package Plan ##

        environment location: /tem/scratch/<GroupDir>/.cryosparc/cryosparc_worker/deps/anaconda

        added / updated specs:
            - _libgcc_mutex==0.1=main
            - ca-certificates==2020.1.1=0
            - certifi==2020.4.5.1=py37_0
            - cffi==1.14.0=py37he30daa8_1
            - chardet==3.0.4=py37_1003
            - conda-package-handling==1.6.1=py37h7b6447c_0
            - conda==4.8.3=py37_0
            - cryptography==2.9.2=py37h1ba5d50_0
            - idna==2.9=py_1
            - ld_impl_linux-64==2.33.1=h53a641e_7
            - libedit==3.1.20181209=hc058e9b_0
            - libffi==3.3=he6710b0_1
            - libgcc-ng==9.1.0=hdf63c60_0
            - libstdcxx-ng==9.1.0=hdf63c60_0
            - ncurses==6.2=he6710b0_1
            - openssl==1.1.1g=h7b6447c_0
            - pip==20.0.2=py37_3
            - pycosat==0.6.3=py37h7b6447c_0
            - pycparser==2.20=py_0
            - pyopenssl==19.1.0=py37_0
            - pysocks==1.7.1=py37_0
            - python==3.7.7=hcff3b4d_5
            - readline==8.0=h7b6447c_0
            - requests==2.23.0=py37_0
            - ruamel_yaml==0.15.87=py37h7b6447c_0
            - setuptools==46.4.0=py37_0
            - six==1.14.0=py37_0
            - sqlite==3.31.1=h62c20be_1
            - tk==8.6.8=hbc83047_0
            - tqdm==4.46.0=py_0
            - urllib3==1.25.8=py37_0
            - wheel==0.34.2=py37_0
            - xz==5.2.5=h7b6447c_0
            - yaml==0.1.7=had09818_2
            - zlib==1.2.11=h7b6447c_3


        The following NEW packages will be INSTALLED:

        _libgcc_mutex      pkgs/main/linux-64::_libgcc_mutex-0.1-main
        ca-certificates    pkgs/main/linux-64::ca-certificates-2020.1.1-0
        certifi            pkgs/main/linux-64::certifi-2020.4.5.1-py37_0
        cffi               pkgs/main/linux-64::cffi-1.14.0-py37he30daa8_1
        chardet            pkgs/main/linux-64::chardet-3.0.4-py37_1003
        conda              pkgs/main/linux-64::conda-4.8.3-py37_0
        conda-package-han~ pkgs/main/linux-64::conda-package-handling-1.6.1-py37h7b6447c_0
        cryptography       pkgs/main/linux-64::cryptography-2.9.2-py37h1ba5d50_0
        idna               pkgs/main/noarch::idna-2.9-py_1
        ld_impl_linux-64   pkgs/main/linux-64::ld_impl_linux-64-2.33.1-h53a641e_7
        libedit            pkgs/main/linux-64::libedit-3.1.20181209-hc058e9b_0
        libffi             pkgs/main/linux-64::libffi-3.3-he6710b0_1
        libgcc-ng          pkgs/main/linux-64::libgcc-ng-9.1.0-hdf63c60_0
        libstdcxx-ng       pkgs/main/linux-64::libstdcxx-ng-9.1.0-hdf63c60_0
        ncurses            pkgs/main/linux-64::ncurses-6.2-he6710b0_1
        openssl            pkgs/main/linux-64::openssl-1.1.1g-h7b6447c_0
        pip                pkgs/main/linux-64::pip-20.0.2-py37_3
        pycosat            pkgs/main/linux-64::pycosat-0.6.3-py37h7b6447c_0
        pycparser          pkgs/main/noarch::pycparser-2.20-py_0
        pyopenssl          pkgs/main/linux-64::pyopenssl-19.1.0-py37_0
        pysocks            pkgs/main/linux-64::pysocks-1.7.1-py37_0
        python             pkgs/main/linux-64::python-3.7.7-hcff3b4d_5
        readline           pkgs/main/linux-64::readline-8.0-h7b6447c_0
        requests           pkgs/main/linux-64::requests-2.23.0-py37_0
        ruamel_yaml        pkgs/main/linux-64::ruamel_yaml-0.15.87-py37h7b6447c_0
        setuptools         pkgs/main/linux-64::setuptools-46.4.0-py37_0
        six                pkgs/main/linux-64::six-1.14.0-py37_0
        sqlite             pkgs/main/linux-64::sqlite-3.31.1-h62c20be_1
        tk                 pkgs/main/linux-64::tk-8.6.8-hbc83047_0
        tqdm               pkgs/main/noarch::tqdm-4.46.0-py_0
        urllib3            pkgs/main/linux-64::urllib3-1.25.8-py37_0
        wheel              pkgs/main/linux-64::wheel-0.34.2-py37_0
        xz                 pkgs/main/linux-64::xz-5.2.5-h7b6447c_0
        yaml               pkgs/main/linux-64::yaml-0.1.7-had09818_2
        zlib               pkgs/main/linux-64::zlib-1.2.11-h7b6447c_3


        Preparing transaction: done
        Executing transaction: done
        installation finished.
        ------------------------------------------------------------------------
            Done.
            anaconda python installation successful.
        ------------------------------------------------------------------------
        Extracting all conda packages...
        ------------------------------------------------------------------------

        ------------------------------------------------------------------------
            Done.
            conda packages installation successful.
        ------------------------------------------------------------------------
        Preparing to install all pip packages...
        ------------------------------------------------------------------------
        Processing ./deps_bundle/python/python_packages/pip_packages/pycuda-2020.1.tar.gz
        Skipping wheel build for pycuda, due to binaries being disabled for it.
        Installing collected packages: pycuda
            Running setup.py install for pycuda ... done
        Successfully installed pycuda-2020.1
        ------------------------------------------------------------------------
            Done.
            pip packages installation successful.
        ------------------------------------------------------------------------
        Main dependency installation completed. Continuing...
        ------------------------------------------------------------------------
        Completed.
        Currently checking hash for ctffind
        Dependencies for ctffind have changed - reinstalling...
        ------------------------------------------------------------------------
        ctffind 4.1.10 installation successful.
        ------------------------------------------------------------------------
        Completed.
        Currently checking hash for cudnn
        Dependencies for cudnn have changed - reinstalling...
        ------------------------------------------------------------------------
        cudnn 8.1.0.77 for CUDA 11 installation successful.
        ------------------------------------------------------------------------
        Completed.
        Currently checking hash for gctf
        Dependencies for gctf have changed - reinstalling...
        ------------------------------------------------------------------------
        Gctf v1.06 installation successful.
        ------------------------------------------------------------------------
        Completed.
        Completed dependency check.

        ******* CRYOSPARC WORKER INSTALLATION COMPLETE *******************

        In order to run processing jobs, you will need to connect this
        worker to a cryoSPARC master.

        ******************************************************************
        ```


    6. Running the new cryosparc instance

        Once both the master and worker updates are complete, restart the cryosparc instance daemons (assuming the user's CRYOSPARC_BASE_PORT is 39030).

        ``` bash
        userid@tem-login0[1|2]-el9 $> cd ~/
        userid@tem-login0[1|2]-el9 $> cryosparcm env
        userid@tem-login0[1|2]-el9 $> cryosparcm status
        userid@tem-login0[1|2]-el9 $> cryosparcm start

        Starting cryoSPARC System master process..
        CryoSPARC is not already running.
        database: started
        command_core: started
            command_core connection succeeded
            command_core startup successful
        command_vis: started
        command_rtp: started
            command_rtp connection succeeded
            command_rtp startup successful
        webapp: started
        app: started
        liveapp: started
        -----------------------------------------------------

        CryoSPARC master started.
        From this machine, access cryoSPARC at
            http://localhost:39030
        and access cryoSPARC Live at
            http://localhost:39036
        please note the legacy cryoSPARC Live application is running at
            http://localhost:39037

        From other machines on the network, access cryoSPARC at
            http://tem-login0[1|2]-el9.gsdc.internal:39030
        and access cryoSPARC Live at
            http://tem-login0[1|2]-el9.gsdc.internal:39036


        Startup can take several minutes. Point your browser to the address
        and refresh until you see the cryoSPARC web interface.
        ```

#### **Initializing the password of non-administrator user?**

??? note "How to reset the password of non-administrator user?"

    The group representative user (e.g., PI) can reset a CryoSPARC non-admin user's password with the following command.
    First, log in to the server (__`tem-login01-el9.sdfarm.kr`__ or __`tem-login02-el9.sdfarm.kr`__) where the cryosparc instance runs, using the representative account. 

    ```bash
    $> cryosparcm resetpassword --email <email address> --password <newpassword>
    ```

#### **Job failure caused by SSD caching**

??? note "How to address job failure caused by SSD caching?"

    During cryosparc configuration, we didn't enable SSD caching support, since the worker nodes lack SSD (or NVMe SSD) drives. However, CryoSPARC's web UI appears to have __SSD caching__ enabled by default. When running jobs that process particles (e.g., Ab-Initio, Homogeneous Refinement, 2D Classification, 3D Variability), you'll find a parameter at the bottom of the job builder under `Compute Settings` called `Cache particle images on SSD`. Turn this off to load raw data from its original location instead.

    You can also set a project-level default. The Cache particle images on SSD parameter defaults to on for every job you build, but if you'd like it off for all jobs in a project, set a project-level default by running:

    ``` bash
    $> cryosparcm cli "set_project_param_default('PX', 'compute_use_ssd', False)"
    ```

    where 'PX' is the Project ID to set the default for (e.g., 'P1', 'P2', etc.)


#### **Job launching failure**

??? note "How to address job launch failure?"

    When submitting a CryoSPARC job to the TEM-FARM lane, you may encounter an error like __Failed to launch!__. If so, first check the __`Number of GPUs to parallelize`__ option under `Compute Settings` in the job builder. Unlike Relion, CryoSPARC jobs can't distribute their worker processes across multiple worker nodes—every job runs on a single CPU or GPU node.

    On the el9 cluster each GPU node has one physical card, and on most nodes that card is split into two MIG instances. A CryoSPARC job can use only one MIG instance, so **set `Number of GPUs to parallelize` to 1** (see [Batch Queues — MIG](../batch/queue.md#mig-multi-instance-gpu)).

    <!-- TODO(el9): verify on tem-vm that a 2-GPU CryoSPARC job on a MIG node fails or uses one instance, and adjust the wording. -->

    ![cryosparc-maxgpus](../images/cryosparc-maxgpus.png)


#### **No heartbeat received**

??? note "Job is unresponsive - no heartbeat received in a few seconds"

    1. Lack of memory
    
        The PBSPro batch system on the GSDC TEM cluster forcibly terminates jobs that exceed their memory requirements by default. If you see the following error during job execution, increase the memory requirement and resubmit the job. See [Job killed for exceeding its memory limit](#job-killed-for-exceeding-its-memory-limit) for how to confirm the cause and choose the request.

        ![cryosparc-maxgpus](../images/cryosparc-noheartbeat.png)

    2. Number of open files allowed per process
   
        Another common cause of a terminated cryosparc worker (and thus no heartbeat) is the per-process limit on open files. As of 2025-08-26, we've raised the soft and hard limits for maximum open files per process from 16,384 (16k) to 1,048,576 (1m). 