# PBS Batch Queues

## **Batch Queue Definition**

The GSDC TEM computing cluster offers multiple batch queues with different characteristics for users submitting jobs to analyze large-scale Cryo-EM data. 
A batch queue is a logical set of CPU and GPU computing resources. Users interact with a specific queue to manage their own jobs. 

Within each queue, submitted jobs run on a first-come-first-served basis, though backfilling (smallest and best-fit) may apply depending on resource availability.
Multiple jobs requiring CPU and/or GPU resources can run concurrently if enough resources are available in the queue.

The cores, memory and GPUs listed below are the most a single chunk (`-l select=...`) can request on each node.
A chunk asking for more than any node in the queue provides (e.g., `ncpus=48` or `mem=384GB`) is never placed and stays queued.

## **Batch Queues**

---

### **cpuQ**

???+ tip "More detailed information about cpuQ"

    **Category(shared or dedicated)** : Shared

    **QueueName** : cpuQ

    **Assigned Computing Resources**
    > * tem-cpu[01-12]-el9 : AMD x86_64 (virtual machine), 40 cores schedulable (`ncpus=`), up to 353GB memory per node (`mem=`)

    **Remarks** : Total 480 CPU cores (12 nodes)

---

### **gpuQ**

???+ tip "More detailed information about gpuQ"

    **Category(shared or dedicated)** : Shared

    **QueueName** : gpuQ

    **Assigned Computing Resources**
    > * tem-gpu[01-04]-el9 : AMD x86_64 (virtual machine), 28 cores schedulable (`ncpus=`), up to 353GB memory per node (`mem=`), one NVIDIA RTX PRO 6000 Blackwell 96GB, MIG disabled — 1 GPU per node (`ngpus=1`, 96GB), `gpu_model=rtxpro6000`
    > * tem-gpu[05-12]-el9 : AMD x86_64 (virtual machine), 28 cores schedulable (`ncpus=`), up to 353GB memory per node (`mem=`), one NVIDIA RTX PRO 6000 Blackwell 96GB split into two `2g.48gb` MIG instances — 2 GPUs per node (`ngpus=2`, 48GB each), `gpu_model=rtxpro6000`

    **Remarks** : Total 336 CPU cores, 20 schedulable GPUs on 12 physical cards (4 × 96GB + 16 × 48GB MIG instances), 12 nodes

    <!-- Values: qstat -Q and cluster.monitor --once on tem-login01-el9, 2026-12-08. TODO(el9): tem-gpu01–04 are on hold with MIG off (automation-9 PLAN M5-14) — update this when they are partitioned too. -->

---

## **GPU models** { #gpu-models }

`gpuQ` nodes carry a `gpu_model` value. Add `gpu_model=<value>` to the `select` statement to run only on that GPU; without it, a job may run on any `gpuQ` node.

| `gpu_model` | GPU | Nodes |
|---|---|---|
| `rtxpro6000` | NVIDIA RTX PRO 6000 Blackwell 96GB | `tem-gpu[01-12]-el9` |
| `a100` | NVIDIA A100 PCIe 40GB or 80GB | not in service yet — a job requesting it stays queued (`Q`) until these nodes are added |

```pre
#PBS -q gpuQ
#PBS -l select=1:ncpus=8:ngpus=1:mem=64GB:gpu_model=rtxpro6000
```

* The value is lower-case and must match exactly — `gpu_model=RTXPRO6000` or `gpu_model=a100-80gb` matches no node, and the job waits forever. Check the reason with `qstat -f <JOB ID> | grep comment`.
* The value names the GPU family only, not the memory: a GPU (`ngpus=1`) on a MIG node is one instance, smaller than the card (see below). Use [the node list](#gpuq) for the memory each node gives a job.

<!-- Values: automation-9 PLAN M5-16 (2026-12-10, roles/openpbs gpu_model — set on tem-gpu01–12, job test passed). TODO(el9): when the A100 nodes join gpuQ, add them to the node list above and drop "not in service yet". -->

## **MIG (Multi-Instance GPU)**

Most GPU nodes split their single physical card into two isolated **MIG instances** of 48GB each.
PBS schedules each instance as one GPU, so `ngpus=1` on `tem-gpu[05-12]-el9` gives your job **one 48GB instance**, not the whole card.

* Each instance has its own memory and compute slices; a job cannot see or use the other instance on the same card.
* `nvidia-smi -L` inside a job lists the instance (`MIG 2g.48gb Device ...`) instead of a full GPU.
* A single CUDA process can use only **one** MIG instance. Requesting `ngpus=2` on a MIG node gives the job both instances, but a program uses the second one only if it starts one process per GPU (e.g., RELION with MPI, CryoSPARC jobs with more than one GPU).
* Full 96GB cards are currently only on `tem-gpu[01-04]-el9`. A job that needs more than 48GB of GPU memory on one GPU has to run there — request the node explicitly, e.g. `-l select=1:host=tem-gpu01-el9:ncpus=8:ngpus=1:mem=64GB`.
