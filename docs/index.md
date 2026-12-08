# **Welcome to GSDC TEM Users Guide**

This is the GSDC TEM Users Guide for the **new AlmaLinux 9.8 based TEM cluster** (login nodes `tem-login01-el9.sdfarm.kr` and `tem-login02-el9.sdfarm.kr`).

!!! warning "Which cluster are you using?"

    This guide (`el9`) covers the new cluster. If you log in to `tem-ui-al9.sdfarm.kr` or `tem-cs-al9.sdfarm.kr`, you are on the current production cluster — see the [AlmaLinux 9.x based GSDC TEM Users Guide (al9)](https://tem-docs.readthedocs.io/en/al9/) instead.

    The two clusters share the same storage (`/tem/home`, `/tem/scratch`, `/tem/archive`), but their software, batch system and jobs are separate: a job submitted on one cluster is not visible on the other.

For the guide covering the old ScientificLinux 7.x based system, see [Scientific Linux 7.x based GSDC TEM Users Guide](https://tem-docs.readthedocs.io/en/el7/).

## **Notice**

???+ tip "Unified technical support to request the support for resolving technical problems/errors using GSDC services"

    Since September 2026, we've launched GSDC DigitalHub Portal to provide users supports to handle technical problems. 
    
    __[GSDC DigitalHub Portal](https://portal.gsdc.kr)__ : __Technical Support__ -> __Contact Support__

    For technical support requests regarding issues, errors, usage guidance, or additional improvements encountered while using the GSDC TEM analysis infrastructure and environment, please use “Technical Support” -> “Contact Support” in the sidebar menu.

    When you submit a new ticket (inquiry), it will be immediately delivered to the service manager. You can check the entire processing status and details of your ticket on the GSDC Digital Hub portal.
    

???+ tip "(Deprecated) Creating tickets to request the support for resolving technical problems/errors using GSDC services"

    Since March 2021, we've run a GSDC ticketing system to handle technical problems for users and operators, so feel free to create tickets. 
    
    `"Creating tickets"` simply means sending an e-mail to the address below. The e-mail subject prefix determines who on our team the ticket is automatically assigned to.
    
    E-mail address : __gsdc-support at kisti.re.kr__ (__[TEM]__ prefix required in the e-mail subject)



## **Change Log**

* `2026-12-08` - Guide for the new AlmaLinux 9.8 based cluster (`el9`) started from the al9 guide
* `2026-11-11` - Account and research group requests moved to [GSDC DigitalHub Portal](https://portal.gsdc.kr). See [Requesting Accounts](account/account.md)
* `2026-10-14` - cluster.status/cluster.mydata deprecated. Use [cluster.monitor](service/util.md#clustermonitor)/[cluster.quota](service/util.md#clusterquota) instead.
* `2026-10-01` - Technical support requests moved to [GSDC DigitalHub Portal](https://portal.gsdc.kr) (e-mail ticketing deprecated)
* `2026-10-01` - CryoSPARC and its FAQs modified (for CRYOSPARC_MASTER_HOSTNAME change and also SSH tunneling method)
* `2026-07-28` - CryoDRGN, DeepEMHancer added for analysis tools
* `2026-04-13` - Conda environment configuration guide added
* `2025-11-20` - GlobusOnline data transfer guide added
* `2025-06-18` - OS upgrades and migration completed
* `2025-05-14` - AlmaLinux9-based TEM users guide released
* `2025-04-21` - DevOps codes for all the analysis tools have been refactored and distributed on the new cluster system
* `2025-02-28` - We are under migrating all the service nodes OS from ScientificLinux 7.x to AlmaLinux 9.x