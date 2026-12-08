# GSDC TEM Cluster Management Softwares

## Operating System (OS)

* Name : AlmaLinux
* Version : 9.8
* Description : Open-source, community-driven Linux operating system
* URL : [https://almalinux.org](https://almalinux.org)

## Build Tools (Compilers)

### GNU 
* Name : GNU Compiler
* Version : 11.5.0
* Description : Compiler for the GNU operating system
* URL : [https://gcc.gnu.org](https://gcc.gnu.org)

???+ note "ModulePaths for GNU Compiler"

    ```bash
    gcc/11.5.0
    ```

### Intel
* Name : Intel Compiler Collection (OneAPI)
* Version : 2026.2
* Description : Compiler collection for generating optimized executables. The el9 nodes have AMD CPUs, so Intel-compiled programs on this cluster are built for the AVX2 instruction set (`-march=core-avx2`) rather than Intel-only targets.
* URL : [https://www.intel.com/content/www/us/en/developer/tools/oneapi/toolkits.html](https://www.intel.com/content/www/us/en/developer/tools/oneapi/toolkits.html)

???+ note "ModulePaths for Intel Compiler"

    ```bash
    intel/ccl/2022.2.0                  intel/dnnl/3.13.2                   intel/mkl/2026.2
    intel/compiler-intel-llvm/2026.2.0  intel/dpl/2022.14                   intel/mpi/2021.19
    intel/compiler-rt/2026.2.0          intel/intel_ipp_intel64/2026.1      intel/tbb/2023.2
    intel/compiler/2026.2.0             intel/intel_ippcp_intel64/2026.2    intel/tcm/1.6
    intel/debugger/2026.2.0             intel/libfabric/2.6.13              intel/umf/1.2.0
    intel/dev-utilities/2026.2.0                                            intel/vtune/2026.6
    ```

## Environment Modules
* Name : LMOD
* Version : 9.4.5
* Description : A Lua-based module system that handles the MODULEPATH hierarchy problem. Environment Modules let users dynamically change their environment through modulefiles.
* URL : [https://lmod.readthedocs.io/en/latest](https://lmod.readthedocs.io/en/latest)

## Batch System
* Name : PBS Professional (Community Edition)
* Version : 23.06.06
* Description : Job scheduling and workload management for high-performance computing (HPC) environments—clusters, clouds, and supercomputers—improving system efficiency and productivity.
* URL : [https://github.com/openpbs/openpbs](https://github.com/openpbs/openpbs)

## MPI (Message Passing Interfaces)
* Name : OpenMPI
* Version : 5.0.3
* Description : An open source Message Passing Interface implementation that is developed and maintained by a consortium of academic, research, and industry partners.
* URL : [https://www.open-mpi.org](https://www.open-mpi.org)

???+ note "ModulePaths for MPI"

    ```bash
    openmpi/5.0.3/gcc-11.5.0
    openmpi/5.0.3/intel-compiler-2026.2.0    (default)
    ```

    `module load openmpi` without the full name loads the **Intel** build. For GNU-compiled programs, load `openmpi/5.0.3/gcc-11.5.0` explicitly.

## Virtual Environments
* Name : Miniconda
* Version : py312_26.9.4-0
* Description : A distribution of Python and R with a collection of tools for data science and machine learning, used to develop and manage data science and AI projects.
* URL : [https://anaconda.com](https://anaconda.com)

???+ note "ModulePaths for Miniconda"

    ```bash
    miniconda3/py312_26.9.4-0
    ```

## NVIDIA Software Development Kit (SDK)
* Name : CUDA
* Version : 12.8, 13.5
* Description : A parallel computing platform and programming model created by NVIDIA
* URL : [https://developer.nvidia.com/cuda-toolkit](https://developer.nvidia.com/cuda-toolkit)

???+ note "ModulePaths for CUDA"

    ```bash
    cuda/12.8
    cuda/13.5    (default)
    ```
