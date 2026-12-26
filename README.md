# Hi, I'm Onur

I'm an IT systems integration apprentice in Germany. I use my Proxmox homelab to build and test automation that I can run from my phone while my desktop is off.

## [Pocket Chat Core](https://github.com/Onur160903/pocket-chat-core)

What happens if you tap **Send**, lose your connection, and start typing your next message before the first one gets through?

I wrote a small Java library to handle that awkward moment. It keeps the first request marked as uncertain, blocks a second send, and preserves your new draft when the original receipt finally arrives.

[Run the example](https://github.com/Onur160903/pocket-chat-core#run-locally) · [Read the 27 checks](https://github.com/Onur160903/pocket-chat-core/blob/main/tests/ReliabilityTests.java)

## In my homelab

I run Hermes Agent on an Ubuntu VM and connect over Tailscale. I'm working on a workflow where I can start a task from my phone, let an agent work on a Git branch, and review the test results and diff before anything gets merged.

Next up, I want to make it easy to tell which steps finished if my phone disconnects halfway through a job.
