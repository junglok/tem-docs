# Computing and Storage Resources in GSDC TEM

![gsdc-tem-overview](../images/gsdc-tem-overview.jpg)
/// caption
Overall architecture of GSDC TEM Computing and Storage Resources (including Data Transfer Nodes)
///

## Login Servers

| Server Name            | Specification                                                           | Remarks               |
| ---------------------- | ----------------------------------------------------------------------- | --------------------- |
| __tem-login01-el9.sdfarm.kr__ | AMD EPYC 9655, 40 vCPUs, 314GB Memory (virtual machine)             | Login, job submission, CryoSPARC master |
| __tem-login02-el9.sdfarm.kr__ | AMD EPYC 9655, 40 vCPUs, 314GB Memory (virtual machine)             | Login, job submission, CryoSPARC master |


<!-- Login, DTN and batch server values: nproc, free -g and lscpu on tem-login01/02-el9, tem-dm01-el9 and tem-ce01-el9, 2026-12-09. -->

## Data Transfer(Mover) Servers

| Server Name            | Specification                                                           | Remarks               |
| ---------------------- | ----------------------------------------------------------------------- | --------------------- |
| __tem-dm01-el9.sdfarm.kr__   | AMD EPYC 9655, 40 vCPUs, 314GB Memory (virtual machine)                | SFTP (Globus: in preparation) |
| tem-dtn-el7                | Intel Xeon 2.7GHz 18Core * 2CPUs, 384GB Memory<br>(only visible to CryoEM sites)                      | Rclone, GridFTP       |


## Batch System Server

| Server Name            | Specification                                                           | Remarks               |
| ---------------------- | ----------------------------------------------------------------------- | --------------------- |
| tem-ce01-el9           | AMD EPYC 9655, 40 vCPUs, 314GB Memory (virtual machine)                    | OpenPBS 23.06 batch scheduler |


## Computing Resources

| Server Name                           | Specification                                                 | Remarks          |
| ------------------------------------- | ------------------------------------------------------------- | ---------------- |
| tem-cpu[01-12]-el9                    | AMD x86_64 (virtual machine), 40 cores and up to 353GB memory per node (`mem=`) | 480 Cores total<br>12 nodes  |
| tem-gpu[01-12]-el9                    | :material-check: AMD x86_64 (virtual machine), 28 cores and up to 353GB memory per node (`mem=`)<br>:material-check: NVIDIA RTX PRO 6000 Blackwell 96GB, one card per node, MIG-partitioned into two 48GB GPU instances on most nodes | 336 Cores total<br>20 GPUs total (12 physical cards)<br>12 nodes |

<!-- Per-node values: cluster.monitor --once on tem-login01-el9, 2026-12-08 (from PBS resources_available). -->

All compute nodes are virtual machines. Per-node cores, memory and the number of schedulable GPUs are listed in [Batch Queues](../batch/queue.md).


## Storage Resources

| Category               | Specification                                   | Remarks                    |
| ---------------------- | ----------------------------------------------- | -------------------------- |
| Users Home Directory   | :material-check: 100GB / each account(ID)       | /tem/home/__UserID__       |
| Scratch Directory      | :material-check: 80TB / each research group     | /tem/scratch/__GroupDir__  |
| Archiving Directory    | :material-check: 500TB / each Cryo-EM site      | /tem/archive/__SiteDir__   |
