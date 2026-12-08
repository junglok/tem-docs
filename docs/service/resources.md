# Computing and Storage Resources in GSDC TEM

![gsdc-tem-overview](../images/gsdc-tem-overview.jpg)
/// caption
Overall architecture of GSDC TEM Computing and Storage Resources (including Data Transfer Nodes)
///

## Login Servers

| Server Name            | Specification                                                           | Remarks               |
| ---------------------- | ----------------------------------------------------------------------- | --------------------- |
| __tem-login01-el9.sdfarm.kr__ | AMD x86_64, 40 vCPUs, 314GB Memory (virtual machine)             | Login, job submission, CryoSPARC master |
| __tem-login02-el9.sdfarm.kr__ | AMD x86_64, 40 vCPUs, 314GB Memory (virtual machine)             | Login, job submission, CryoSPARC master |


## Data Transfer(Mover) Servers

| Server Name            | Specification                                                           | Remarks               |
| ---------------------- | ----------------------------------------------------------------------- | --------------------- |
| __tem-dm-el9.sdfarm.kr__   | AMD x86_64, 40 vCPUs, 314GB Memory (virtual machine)                | SFTP (Globus: in preparation) |
| tem-dtn-el7                | Intel Xeon 2.7GHz 18Core * 2CPUs, 384GB Memory<br>(only visible to CryoEM sites)                      | Rclone, GridFTP       |


## Batch System Server

| Server Name            | Specification                                                           | Remarks               |
| ---------------------- | ----------------------------------------------------------------------- | --------------------- |
| tem-ce01-el9           | AMD x86_64, 40 vCPUs, 314GB Memory (virtual machine)                    | OpenPBS 23.06 batch scheduler |


## Computing Resources

| Server Name                           | Specification                                                 | Remarks          |
| ------------------------------------- | ------------------------------------------------------------- | ---------------- |
| tem-cpu[01-12]-el9                    | AMD x86_64, 40 vCPUs per node (virtual machine)               | 12 nodes         |
| tem-gpu[01-12]-el9                    | :material-check: NVIDIA RTX PRO 6000 Blackwell 96GB, one card per node<br>:material-check: MIG-partitioned into two 48GB GPU instances on most nodes | 12 nodes<br>12 physical GPUs |

<!-- TODO(el9): fill in per-node cores/memory as PBS reports them (pbsnodes -av: resources_available.ncpus/mem/ngpus) and the totals. -->

All compute nodes are virtual machines. Per-node cores, memory and the number of schedulable GPUs are listed in [Batch Queues](../batch/queue.md).


## Storage Resources

| Category               | Specification                                   | Remarks                    |
| ---------------------- | ----------------------------------------------- | -------------------------- |
| Users Home Directory   | :material-check: 100GB / each account(ID)       | /tem/home/__UserID__       |
| Scratch Directory      | :material-check: 80TB / each research group     | /tem/scratch/__GroupDir__  |
| Archiving Directory    | :material-check: 500TB / each Cryo-EM site      | /tem/archive/__SiteDir__   |
