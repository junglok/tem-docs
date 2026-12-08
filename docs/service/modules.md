# Environment Modules

<!-- Examples on this page are real tem-vm output (tem-login01-el9, 2026-12-08): avail, keyword, spider, show, list after load. `module overview` and `module help` were derived from them. -->

## Overview

Environment Modules (Lmod) is a tool that helps users manage their Unix or Linux shell environment by dynamically adding or removing groups of related environment-variable settings.

Lmod is a Lua-based module system that handles the MODULEPATH hierarchy problem. It provides a convenient way to dynamically change your environment through modulefiles. 

This includes easily adding or removing directories from the PATH environment variable. Modulefiles for library packages set environment variables that specify where the library and header files can be found.

## Listing the loaded modules

* To list all the modules the user has already loaded:

=== ":material-powershell: Command"

    ```bash
    $> module list
    ```

=== ":material-alpha-e-box-outline: Example"

    ```bash
    $> module list
    Currently Loaded Modules:
      1) miniconda3/py312_26.9.4-0   2) gcc/11.5.0   3) cuda/13.5   4) openmpi/5.0.3/gcc-11.5.0   5) apps/relion/4.0.1/gpu/cuda-13.5

    ```

## Finding out what modules are available

* To find out what modules are available to load:

=== ":material-powershell: Command"

    ```bash
    $> module avail
    ```

=== ":material-alpha-e-box-outline: Example"

    ```bash
    $> module avail

    ---------------------------------------- /tem/el9/system/lmod/9.4.5/modulefiles/compiler -----------------------------------------
       gcc/11.5.0                            intel/debugger/2026.2.0           intel/intel_ippcp_intel64/2026.2    intel/tcm/1.6
       intel/ccl/2022.2.0                    intel/dev-utilities/2026.2.0      intel/libfabric/2.6.13              intel/umf/1.2.0
       intel/compiler-intel-llvm/2026.2.0    intel/dnnl/3.13.2                 intel/mkl/2026.2                    intel/vtune/2026.6
       intel/compiler-rt/2026.2.0            intel/dpl/2022.14                 intel/mpi/2021.19
       intel/compiler/2026.2.0               intel/intel_ipp_intel64/2026.1    intel/tbb/2023.2

    ------------------------------------------- /tem/el9/system/lmod/9.4.5/modulefiles/mpi -------------------------------------------
       openmpi/5.0.3/gcc-11.5.0    openmpi/5.0.3/intel-compiler-2026.2.0 (D)

    -------------------------------------- /tem/el9/system/lmod/9.4.5/modulefiles/acceleration ---------------------------------------
       cuda/12.8    cuda/13.5 (D)

    ----------------------------------------- /tem/el9/system/lmod/9.4.5/modulefiles/virtual -----------------------------------------
       miniconda3/py312_26.9.4-0

    -------------------------------------- /tem/el9/system/lmod/9.4.5/modulefiles/applications ---------------------------------------
       apps/aretomo2/1.1.3/gpu/cuda-12.8           apps/relion/4.0.1/cpu/intel-compiler-2026.2.0 (D)
       apps/aretomo2/1.1.3/gpu/cuda-13.5    (D)    apps/relion/4.0.1/gpu/cuda-12.8
       apps/aretomo3/2.3.3/gpu/cuda-12.8           apps/relion/4.0.1/gpu/cuda-13.5               (D)
       apps/aretomo3/2.3.3/gpu/cuda-13.5    (D)    apps/relion/5.0.1/cpu/gcc-11.5.0
       apps/cistem/1.0.0/cpu/gcc-11.5.0            apps/relion/5.0.1/cpu/intel-compiler-2026.2.0 (D)
       apps/cryodrgn/4.3.1/gpu/cuda-13.x           apps/relion/5.0.1/gpu/cuda-12.8
       apps/ctffind/4.1.14/cpu/gcc-11.5.0          apps/relion/5.0.1/gpu/cuda-13.5               (D)
       apps/deepemhancer/0.18/gpu/cuda-12.x        apps/resmap/1.1.4
       apps/gctffind/1.2.6/gpu/cuda-12.8           apps/summovie/1.0.2
       apps/gctffind/1.2.6/gpu/cuda-13.5    (D)    apps/topaz/0.2.5/gpu/cuda-12.8
       apps/motioncor3/1.2.4/gpu/cuda-12.8         apps/topaz/0.2.5_filaments/gpu/cuda-12.8
       apps/motioncor3/1.2.4/gpu/cuda-13.5  (D)    apps/topaz/0.3.1/gpu/cuda-12.8
       apps/pyem/0.69                              apps/topaz/0.3.21/gpu/cuda-12.8
       apps/relion/4.0.1/cpu/gcc-11.5.0            apps/unblur/1.0.2

      Where:
       D:  Default Module

    If the avail list is too long consider trying:

    "module --default avail" or "ml -d av" to just list the default modules.
    "module overview" or "ml ov" to display the number of modules for each name.

    Use "module spider" to find all possible modules and extensions.
    Use "module keyword key1 key2 ..." to search for all possible modules matching any of the "keys".
    ```

* When a system has many modules, it can be hard to see what's available. Lmod's **overview command** gives a concise listing.

=== ":material-powershell: Command"

    ```bash
    $> module overview
    ```

=== ":material-alpha-e-box-outline: Example"

    ```bash
    $> module overview
    ------------ /tem/el9/system/lmod/9.4.5/modulefiles/compiler ------------
    gcc                       (1)   intel/intel_ipp_intel64   (1)
    intel/ccl                 (1)   intel/intel_ippcp_intel64 (1)
    intel/compiler            (1)   intel/libfabric           (1)
    intel/compiler-intel-llvm (1)   intel/mkl                 (1)
    intel/compiler-rt         (1)   intel/mpi                 (1)
    intel/debugger            (1)   intel/tbb                 (1)
    intel/dev-utilities       (1)   intel/tcm                 (1)
    intel/dnnl                (1)   intel/umf                 (1)
    intel/dpl                 (1)   intel/vtune               (1)

    ------------ /tem/el9/system/lmod/9.4.5/modulefiles/mpi ------------
    openmpi/5.0.3 (2)

    ------------ /tem/el9/system/lmod/9.4.5/modulefiles/acceleration ------------
    cuda (2)

    ------------ /tem/el9/system/lmod/9.4.5/modulefiles/virtual ------------
    miniconda3 (1)

    ------------ /tem/el9/system/lmod/9.4.5/modulefiles/applications ------------
    apps/aretomo2/1.1.3/gpu        (2)   apps/relion/4.0.1/gpu          (2)
    apps/aretomo3/2.3.3/gpu        (2)   apps/relion/5.0.1/cpu          (2)
    apps/cistem/1.0.0/cpu          (1)   apps/relion/5.0.1/gpu          (2)
    apps/cryodrgn/4.3.1/gpu        (1)   apps/resmap                    (1)
    apps/ctffind/4.1.14/cpu        (1)   apps/summovie                  (1)
    apps/deepemhancer/0.18/gpu     (1)   apps/topaz/0.2.5/gpu           (1)
    apps/gctffind/1.2.6/gpu        (2)   apps/topaz/0.2.5_filaments/gpu (1)
    apps/motioncor3/1.2.4/gpu      (2)   apps/topaz/0.3.1/gpu           (1)
    apps/pyem                      (1)   apps/topaz/0.3.21/gpu          (1)
    apps/relion/4.0.1/cpu          (2)   apps/unblur                    (1)
    ```

## Searching modules

* Keyword search tool: searches any help message or `whatis` description for the given word(s).

=== ":material-powershell: Command"

    ```bash
    $> module keyword <keyword>
    ```

=== ":material-alpha-e-box-outline: Example"

    ```bash
    $> module keyword cuda
    -------------------------------------------------------------------------------------------------------------------------------

    The following modules match your search criteria: "cuda"
    -------------------------------------------------------------------------------------------------------------------------------

      apps/aretomo2/1.1.3/gpu: apps/aretomo2/1.1.3/gpu/cuda-12.8, apps/aretomo2/1.1.3/gpu/cuda-13.5
        Alignment and Reconstruction for Electron Tomography

      apps/aretomo3/2.3.3/gpu: apps/aretomo3/2.3.3/gpu/cuda-12.8, apps/aretomo3/2.3.3/gpu/cuda-13.5
        Alignment and Reconstruction for Electron Tomography

      apps/cryodrgn/4.3.1/gpu: apps/cryodrgn/4.3.1/gpu/cuda-13.x
        cryodrgn

      apps/deepemhancer/0.18/gpu: apps/deepemhancer/0.18/gpu/cuda-12.x
        deepEMhancer

      apps/topaz/0.2.5/gpu: apps/topaz/0.2.5/gpu/cuda-12.8
        Topaz

      apps/topaz/0.2.5_filaments/gpu: apps/topaz/0.2.5_filaments/gpu/cuda-12.8
        Topaz

      apps/topaz/0.3.1/gpu: apps/topaz/0.3.1/gpu/cuda-12.8
        Topaz

      apps/topaz/0.3.21/gpu: apps/topaz/0.3.21/gpu/cuda-12.8
        Topaz

      cuda: cuda/12.8, cuda/13.5
        NVIDIA CUDA

    -------------------------------------------------------------------------------------------------------------------------------

    To learn more about a package execute:

       $ module spider Foo

    where "Foo" is the name of a module.

    To find detailed information about a particular package you
    must specify the version if there is more than one version:

       $ module spider Foo/11.1

    -------------------------------------------------------------------------------------------------------------------------------
    ```

* Spider command: another way to search for modules is the "module spider" command, which searches the entire list of possible modules. 

=== ":material-powershell: Command"

    ```bash
    $> module spider <keyword>
    ```

=== ":material-alpha-e-box-outline: Example"

    ```bash
    $> module spider cuda

    -------------------------------------------------------------------------------------------------------------------------------
      cuda:
    -------------------------------------------------------------------------------------------------------------------------------
        Description:
          NVIDIA CUDA

         Versions:
            cuda/12.8
            cuda/13.5

    -------------------------------------------------------------------------------------------------------------------------------
      For detailed information about a specific "cuda" package (including how to load the modules) use the module's full name.
      Note that names that have a trailing (E) are extensions provided by other modules.
      For example:

         $ module spider cuda/13.5
    -------------------------------------------------------------------------------------------------------------------------------
    ```

## Showing the details of a module

There are several ways to use the show sub-command to view a modulefile's contents. The first shows the module's functions instead of executing them:

=== ":material-powershell: Command"

    ```bash
    $> module show <modulePath>
    ```

=== ":material-alpha-e-box-outline: Example"

    ```bash
    $> module show apps/relion/5.0.1/gpu/cuda-13.5
    -------------------------------------------------------------------------------------------------------------------------------
       /tem/el9/system/lmod/9.4.5/modulefiles/applications/apps/relion/5.0.1/gpu/cuda-13.5.lua:
    -------------------------------------------------------------------------------------------------------------------------------
    help([[
    Relion version 5.0.1 built on top of GPU build tools:
    RELION (for REgularised LIkelihood OptimisatioN, pronounce rely-on) is a stand-alone computer program
    that employs an empirical Bayesian approach to refinement of (multiple) 3D reconstructions or 2D class averages in electron cryo-microscopy.

    https://relion.readthedocs.io/en/release-4.0/index.html

    ]])
    whatis("Name:         RELION")
    whatis("Version:      5.0.1 on top of GPU build tools")
    whatis("Description:  RELION (for REgularised LIkelihood OptimisatioN, pronounce rely-on)")
    whatis("URL:          https://relion.readthedocs.io/")
    whatis("Categories:   Cryo-EM, Cryo-ET, data analysis, MPI")
    whatis("Keywords:     RHEL9, data analysis, GPU build tools")
    depends_on("miniconda3/py312_26.9.4-0")
    depends_on("gcc/11.5.0")
    depends_on("cuda/13.5")
    depends_on("openmpi/5.0.3/gcc-11.5.0")
    prepend_path("PATH","/tem/el9/applications/relion-5.0.1-gpu-cuda-13.5/bin")
    prepend_path("LD_LIBRARY_PATH","/tem/el9/applications/relion-5.0.1-gpu-cuda-13.5/lib")
    setenv("LANG","en_US.UTF-8")
    setenv("TORCH_HOME","~/.cache/torch")
    setenv("RELION_QUEUE_USE","yes")
    setenv("RELION_QUEUE_NAME","gpuQ")
    setenv("RELION_QSUB_COMMAND","qsub")
    setenv("RELION_QSUB_EXTRA_COUNT","4")
    setenv("RELION_QSUB_EXTRA1","Number of Nodes")
    setenv("RELION_QSUB_EXTRA2","Number of processes per each node")
    setenv("RELION_QSUB_EXTRA3","Number of GPUs per node")
    setenv("RELION_QSUB_EXTRA4","Amount of memory(GB) per each node")
    setenv("RELION_QSUB_EXTRA1_DEFAULT","1")
    setenv("RELION_QSUB_EXTRA2_DEFAULT","3")
    setenv("RELION_QSUB_EXTRA3_DEFAULT","2")
    setenv("RELION_QSUB_EXTRA4_DEFAULT","64")
    conflict("apps/relion")
    ```


## Accessing a modulefile's help

Modulefiles can contain help messages. To access a modulefile's help:

=== ":material-powershell: Command"

    ```bash
    $> module help <modulePath>
    ```

=== ":material-alpha-e-box-outline: Example"

    ```bash
    $> module help apps/relion/5.0.1/gpu/cuda-13.5
    ----------------- Module Specific Help for "apps/relion/5.0.1/gpu/cuda-13.5" -----------------
    Relion version 5.0.1 built on top of GPU build tools:
    RELION (for REgularised LIkelihood OptimisatioN, pronounce rely-on) is a stand-alone computer program
    that employs an empirical Bayesian approach to refinement of (multiple) 3D reconstructions or 2D class averages in electron cryo-microscopy.

    https://relion.readthedocs.io/en/release-4.0/index.html
    ```

## Loading modules

* To load packages, simply run:

=== ":material-powershell: Command"

    ```bash
    $> module load <modulePath1> <modulePath2> ...
    ```

=== ":material-alpha-e-box-outline: Example"

    ```bash
    $> module list
    No modules loaded
    $> module load apps/relion/4.0.1/gpu/cuda-13.5
    $> module list
    Currently Loaded Modules:
      1) miniconda3/py312_26.9.4-0   2) gcc/11.5.0   3) cuda/13.5   4) openmpi/5.0.3/gcc-11.5.0   5) apps/relion/4.0.1/gpu/cuda-13.5
    ```

## Unloading modules

* To unload packages, run:

=== ":material-powershell: Command"

    ```bash
    $> module unload <modulePath1> <modulePath2> ...
    ```

=== ":material-alpha-e-box-outline: Example"

    ```bash
    $> module list
    Currently Loaded Modules:
      1) miniconda3/py312_26.9.4-0   2) gcc/11.5.0   3) cuda/13.5   4) openmpi/5.0.3/gcc-11.5.0   5) apps/relion/4.0.1/gpu/cuda-13.5
    $> module unload apps/relion/4.0.1/gpu/cuda-13.5
    $> module list
    No modules loaded
    ```

## Removing all the modules loaded

* To remove all the loaded modules

=== ":material-powershell: Command"

    ```bash
    $> module purge
    ```

=== ":material-alpha-e-box-outline: Example"

    ```bash
    $> module list
    Currently Loaded Modules:
      1) miniconda3/py312_26.9.4-0   2) gcc/11.5.0   3) cuda/13.5   4) openmpi/5.0.3/gcc-11.5.0   5) apps/relion/4.0.1/gpu/cuda-13.5
    $> module purge
    $> module list
    No modules loaded
    ```

## Modules help

* To get a list of all the commands `module` supports:

=== ":material-powershell: Command"

    ```bash
    $> module help
    ```

=== ":material-alpha-e-box-outline: Example"

    ```bash
    $> module help
    Usage: module [options] sub-command [args ...]

    Options:
    -h -? -H --help                   This help message
    -s availStyle --style=availStyle  Site controlled avail style: system (default: system)
    --regression_testing              Lmod regression testing
    -b --brief                        brief listing with only user specified modules
    -D                                Program tracing written to stderr
    --debug=dbglvl                    Program tracing written to stderr (where dbglvl is a number 1,2,3)
    --pin_versions                    When doing a restore use specified version, do not follow defaults
    -d --default                      List default modules only when used with avail
    -q --quiet                        Do not print out warnings
    --expert                          Expert mode
    -t --terse                        Write out in machine readable format for commands: list, avail, spider, savelist
    --initial_load                    loading Lmod for first time in a user shell
    --latest                          Load latest (ignore default)
    -I --ignore_cache                 Treat the cache file(s) as out-of-date
    --novice                          Turn off expert and quiet flag
    --raw                             Print modulefile in raw output when used with show
    -w twidth --width=twidth          Use this as max term width
    -v --version                      Print version info and quit
    -r --regexp                       use regular expression match
    --gitversion                      Dump git version in a machine readable way and quit
    --dumpversion                     Dump version in a machine readable way and quit
    --dumpname                        Dump the name Lmod in a machine readable way and quit
    --check_syntax --checkSyntax      Checking module command syntax: do not load
    --config                          Report Lmod Configuration
    --miniConfig                      Report Lmod Configuration differences
    --config_json                     Report Lmod Configuration in json format
    --mt                              Report Module Table State
    --timer                           report run times
    -f --force                        force removal of a sticky module or save an empty collection
    --redirect                        Send the output of list, avail, spider to stdout (not stderr)
    --no_redirect                     Force output of list, avail and spider to stderr
    --show_hidden -A --all            Avail and spider will report hidden modules
    --spider_timeout=timeout          a timeout for spider
    -T --trace                        trace major changes such as loads
    --nx --no_extensions              Do not print extensions
    --loc --location                  Just print the file location when using show
    --terse_show_extensions           report extensions when doing a terse avail
    --pod                             Generate pod format

    module [options] sub-command [args ...]

    Help sub-commands:
    help                              prints this message
    help                module [...]  print help message from module(s)

    Loading/Unloading sub-commands:
    load | add          module [...]  load module(s)
    try-load | try-add  module [...]  Add module(s), do not complain if not found
    del | unload        module [...]  Remove module(s), do not complain if not found
    swap | sw | switch  m1 m2         unload m1 and load m2
    purge                             unload all modules
    refresh                           reload aliases from current list of modules.
    update                            reload all currently loaded modules.

    Listing / Searching sub-commands:
    list                              List loaded modules
    list                s1 s2 ...     List loaded modules that match the pattern
    avail | av                        List available modules
    avail | av          string        List available modules that contain "string".
    category | cat                    List all categories
    category | cat      s1 s2 ...     List all categories that match the pattern and display their modules
    overview | ov                     List all available modules by short names with number of versions
    overview | ov       string        List available modules by short names with number of versions that contain "string"
    spider                            List all possible modules
    spider              module        List all possible version of that module file
    spider              string        List all module that contain the "string".
    spider              name/version  Detailed information about that version of the module.
    whatis              module        Print whatis information about module
    keyword | key       string        Search all name and whatis that contain "string".

    Searching with Lmod:
    All searching (spider, list, avail, keyword) support regular expressions:


    -r spider           '^p'          Finds all the modules that start with `p' or `P'
    -r spider           mpi           Finds all modules that have "mpi" in their name.
    -r spider           'mpi$         Finds all modules that end with "mpi" in their name.

    Handling a collection of modules:
    save | s                          Save the current list of modules to a user defined "default" collection.
    save | s            name          Save the current list of modules to "name" collection.
    reset                             The same as "restore system"
    restore | r                       Restore modules from the user's "default" or system default.
    restore | r         name          Restore modules from "name" collection.
    restore             system        Restore module state to system defaults.
    savelist                          List of saved collections.
    describe | mcc      name          Describe the contents of a module collection.
    disable             name          Disable (i.e. remove) a collection.

    Deprecated commands:
    getdefault          [name]        load name collection of modules or user's "default" if no name given.
                                        ===> Use "restore" instead  <====
    setdefault          [name]        Save current list of modules to name if given, otherwise save as the default list for you the user.
                                        ===> Use "save" instead. <====

    Miscellaneous sub-commands:
    is-loaded           modulefile    return a true status if module is loaded
    is-avail            modulefile    return a true status if module can be loaded
    show                modulefile    show the commands in the module file.
    use [-a]            path          Prepend or Append path to MODULEPATH.
    unuse               path          remove path from MODULEPATH.
    tablelist                         output list of active modules as a lua table.

    Important Environment Variables:
    LMOD_COLORIZE                     If defined to be "YES" then Lmod prints properties and warning in color.


    Lmod Web Sites

    Documentation:    https://lmod.readthedocs.org
    GitHub:           https://github.com/TACC/Lmod
    SourceForge:      https://lmod.sf.net
    TACC Homepage:    https://www.tacc.utexas.edu/research-development/tacc-projects/lmod

    To report a bug please read https://lmod.readthedocs.io/en/latest/075_bug_reporting.html

    Modules based on Lua: Version 8.7.53 2024-10-12 19:57 -05:00
        by Robert McLay mclay@tacc.utexas.edu    
    ```