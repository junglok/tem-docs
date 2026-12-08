# SSH Login

!!! note "Set your password and OTP on the portal first"

    Before connecting to the login servers, log in to the __[GSDC DigitalHub Portal](https://portal.gsdc.kr)__ with the initial password from your approval e-mail, set a new password and register OTP (One-Time-Password). See [Requesting Accounts — Step 2](account.md#step-2-first-login-change-password-and-register-otp) and [OTP](otp.md). Use the same password and OTP for SSH login.

## Linux/Mac Users

On Linux/Mac, use the built-in `ssh` command to connect to GSDC TEM login servers.

=== "tem-login01-el9.sdfarm.kr"
    ``` yaml linenums="1"
    $> ssh -Y -o Port=<port> <userID>@tem-login01-el9.sdfarm.kr
    First Factor:
    Second Factor:
    ```

=== "tem-login02-el9.sdfarm.kr"
    ``` yaml linenums="1"
    $> ssh -Y -o Port=<port> <userID>@tem-login02-el9.sdfarm.kr
    First Factor:
    Second Factor:
    ```

!!! note

    * line 1: `-Y (-X)` enables trusted (or untrusted) X11 forwarding. `port` is the SSH port number given in your account approval notice (it is not the default port 22).
    * line 2: `First Factor` is the password you set on the portal.
    * line 3: `Second Factor` is the six-digit OTP code from the authenticator app you registered on the portal.

!!! info "A tmux session opens automatically"

    On the login and data transfer nodes, every interactive SSH login starts inside a new **tmux** session, and the session locks itself after 30 minutes without input. See [Utilities — TMUX](../service/util.md#tmux) for how to unlock it, reattach to it, or turn the automatic start off.

!!! warning "Repeated login failures lock your access"

    Five failed login attempts (password or OTP) within 15 minutes lock your account on that node for 10 minutes. Repeated failures from the same network address within an hour also block that address until an administrator releases it. See [FAQs — Releasing the account lock](../faqs/faq.md#releasing-the-account-lock).

## Windows Users

### MobaXterm

* Download and install [MobaXterm](https://mobaxterm.mobatek.net)
* MobaXterm is an enhanced terminal for Windows with a **self-contained X11 server**, SSH client, network tools, and more.
* After launching MobaXterm, click `Sessions`
* In the `Session settings` dialog, select `SSH`

![mobaxterm-1](../images/mobaxterm-1.jpg)

* Enter __`tem-login01-el9.sdfarm.kr`__ or __`tem-login02-el9.sdfarm.kr`__ as the `Remote host`.
* Check `Specify username`, then enter your account and the designated `Port` number.
* In the `Advanced SSH settings` tab, check `X11-Forwarding` and `Compression`, and set `Remote environment` to interactive shell.
* Click OK and proceed with login (authentication using the first and second factors).


### Putty

* Download and install [Putty](https://www.putty.org)

!!! info

    To use X11 forwarding (controlling an X11 GUI application running server-side, over the SSH channel), Putty requires a third-party X Window manager (e.g., Xming, Xmanager) pre-installed on the client workstation.

* After launching Putty, in the `Putty Configuration` dialog, click `Session`.
* In the right panel, enter __`tem-login01-el9.sdfarm.kr`__ or __`tem-login02-el9.sdfarm.kr`__ as the `Host Name`.
* Also enter the designated `Port` number.
* Go to `Connection`->`SSH`->`Auth`->`X11` and check `Enable X11 forwarding`.
* Go back to `Session`, optionally save the profile under a session name, and click `Open` to connect to the login servers.

![putty-1](../images/putty-1.jpg)

![putty-2](../images/putty-2.jpg)