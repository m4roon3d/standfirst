# The five-minute timer

A Cloudflare Worker that starts "Collect and publish" every five minutes. It fits in Cloudflare's free plan.

It needs two repository secrets (Settings → Secrets and variables → Actions):

- `TIMER_TOKEN`: a fine-grained GitHub token for this repository only, with **Actions: Read and write** and nothing else.
- `CLOUDFLARE_API_TOKEN`: a Cloudflare token made from the "Edit Cloudflare Workers" template.

Then run Actions → **Set up the five-minute timer**. When the GitHub token expires, replace the secret and run it again.
