# Relion

<!-- TODO(el9): `module avail apps/relion` below is real output (tem-login01-el9, 2026-12-08). The `module list` / `which relion` outputs in step 2–3 were adapted by hand — replace with real output. -->

RELION (for REgularised LIkelihood OptimisatioN, pronounced "rely-on") is a stand-alone program that uses an empirical Bayesian approach to refine 3D reconstructions or 2D class averages in electron cryo-microscopy (cryo-EM).

## Executing relion

1. Find out relion applications module path by `module avail` command

    ``` bash
    $> module avail apps/relion

    -------------------------------------- /tem/el9/system/lmod/9.4.5/modulefiles/applications ---------------------------------------
       apps/relion/4.0.1/cpu/gcc-11.5.0                     apps/relion/5.0.1/cpu/gcc-11.5.0
       apps/relion/4.0.1/cpu/intel-compiler-2026.2.0 (D)    apps/relion/5.0.1/cpu/intel-compiler-2026.2.0 (D)
       apps/relion/4.0.1/gpu/cuda-12.8                      apps/relion/5.0.1/gpu/cuda-12.8
       apps/relion/4.0.1/gpu/cuda-13.5               (D)    apps/relion/5.0.1/gpu/cuda-13.5               (D)

      Where:
       D:  Default Module
    ```

    This shows relion-related module paths (e.g., apps/relion/5.0.1/cpu/intel-compiler-2026.2.0, a module for Relion 5.0.1 built with the Intel compiler),
    with different Relion versions and variants depending on the underlying architecture (x86 or CUDA).
    `(D)` marks the default that `module load apps/relion/5.0.1/gpu` (without the last part) would pick.

2. Load the environment module of relion which you want to use.

    ``` bash
    $> module load apps/relion/4.0.1/gpu/cuda-13.5
    $> module list

    Currently Loaded Modules:
        1) gcc/11.5.0   2) cuda/13.5   3) openmpi/5.0.3/gcc-11.5.0   4) apps/relion/4.0.1/gpu/cuda-13.5

    ```

     Loading the specified module automatically loads all its dependent modules too (check them with the `module list` command).
    
3. Check the binary path of the relion application

    ``` bash
    $> which relion
    /tem/el9/applications/relion-4.0.1-gpu-cuda-13.5/bin/relion
    ```

4. Run relion (assuming X11 forwarding is enabled)

    ``` bash
    $> relion
    ```

    ![relion-1](../images/relion-1.png)


## Relion job templates (Standard submission scripts)

All Relion job templates (also known as standard submission scripts) for PBSPro are located in the following directory: 

**/tem/el9/templates/relion**

<!-- File list: ls /tem/el9/templates/relion on tem-login01-el9, 2026-12-08. The `cat` example below is real output (same day). -->

``` bash
$> cd /tem/el9/templates/relion
$> tree .
.
├── relion-4.0.1-cpu.bash
├── relion-4.0.1-gpu-cuda12.bash
├── relion-4.0.1-gpu-cuda13.bash
├── relion-4.0.1-intel.bash
├── relion-5.0.1-cpu.bash
├── relion-5.0.1-gpu-cuda12.bash
├── relion-5.0.1-gpu-cuda13.bash
└── relion-5.0.1-intel.bash
```

## Relion pre-defined strings

The job template file contains **some pre-defined strings (XXX...XXX)**. 
Each string is replaced with values provided by the user (or set automatically by the program) when a Relion job is submitted using the template.


``` bash
$> cat /tem/el9/templates/relion/relion-4.0.1-gpu-cuda13.bash
#!/bin/bash

### Inherit all current environment variables
#PBS -V

### Queue name
#PBS -q XXXqueueXXX

### GPU cluster use : Specify the number of nodes (XXXextra1XXX)
### the number of processes per each node (XXXextra2XXX)
### the number of GPUs per each node (XXXextra3XXX)
### and the size of required memory per each node (GB, XXXextra4XXX)
#PBS -l select=XXXextra1XXX:ncpus=XXXextra2XXX:ngpus=XXXextra3XXX:mem=XXXextra4XXXGB:mpiprocs=XXXextra2XXX


#PBS -o XXXoutfileXXX
#PBS -e XXXerrfileXXX

#PBS -k eod

###########################################################
### Print Environment Variables
###########################################################
echo ------------------------------------------------------
echo -n 'Job is running on node '; cat $PBS_NODEFILE
echo ------------------------------------------------------
echo PBS: qsub is running on $PBS_O_HOST
echo PBS: originating queue is $PBS_O_QUEUE
echo PBS: executing queue is $PBS_QUEUE
echo PBS: working directory is $PBS_O_WORKDIR
echo PBS: execution mode is $PBS_ENVIRONMENT
echo PBS: job identifier is $PBS_JOBID
echo PBS: job name is $PBS_JOBNAME
echo PBS: node file is $PBS_NODEFILE
echo PBS: current home directory is $PBS_O_HOME
echo PBS: PATH = $PBS_O_PATH
echo ------------------------------------------------------

###########################################################
# Switch to the working directory;
cd $PBS_O_WORKDIR/XXXnameXXX
touch run.out
touch run.err
cd $PBS_O_WORKDIR
###########################################################

### Run:
module load apps/relion/4.0.1/gpu/cuda-13.5
mpirun --mca btl tcp,self --mca btl_tcp_port_min_v4 32768 --mca btl_tcp_port_range_v4 32768 -n XXXmpinodesXXX --map-by node:OVERSUBSCRIBE --machinefile $PBS_NODEFILE XXXcommandXXX

echo "Done!"
```

* GPU script strings

| String          | Meaning                                                                          | Remarks                    |
| --------------- | -------------------------------------------------------------------------------- | -------------------------- |
| **XXXnameXXX**      | Job name                                                                         |                            |
| **XXXcommandXXX**   | Relion command + arguments                                                       |                            |
| **XXXqueueXXX**     | Queue name (`Queue name:`)                                                       | gpuQ                       |
| **XXXextra1XXX**    | Number of nodes (`Number of Nodes:`)                                             | 1-2 (recommended)          |
| **XXXextra2XXX**    | Number of processes per node (`Number of processes per each node:`)              |                            |
| **XXXextra3XXX**    | Number of GPUs per node (`Number of GPUs per node:`)                             | 1-2 (recommended)          |
| **XXXextra4XXX**    | Amount of memory per node (`Amount of memory(GB) per each node:`)                | # of processes per node x 6GB (recommended) |
| **XXXmpinodesXXX**  | Number of nodes x (Number of processes per node)                            |                            |


![relion-gpu](../images/relion-gpu.png)


* CPU scripts strings

| String          | Meaning                                                                          | Remarks                    |
| --------------- | -------------------------------------------------------------------------------- | -------------------------- |
| **XXXnameXXX**      | Job name                                                                         |                            |
| **XXXcommandXXX**   | Relion command to be executed                                                    |                            |
| **XXXqueueXXX**     | Queue name (`Queue name:`)                                                       | cpuQ                       |
| **XXXextra1XXX**    | Number of nodes (`Number of Nodes:`)                                             | 1-2 (recommended)          |
| **XXXextra2XXX**    | Number of processes per node (`Number of processes per each node:`)              |                            |
| **XXXextra3XXX**    | Amount of memory per node (`Amount of memory(GB) per each node:`)                | # of processes per node x 6GB (recommended) |
| **XXXmpinodesXXX**  | (Number of nodes) x (Number of processes per node)                          |                            |

![relion-cpu](../images/relion-cpu.png)