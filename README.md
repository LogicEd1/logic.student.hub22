# LogicEd website

## Adding your Drive links (your upload panel)
1. Make a Google Sheet with this first row: code,type,title,paper,link
2. Add one row per file, for example:
   2210,yearly,June 2025 Paper 12,12,https://drive.google.com/...
   type = yearly, topical, worksheet or notes. paper sets the timer (12 means Paper 1).
3. File > Share > Publish to web > choose the sheet and CSV > Publish.
4. Paste that link into SHEET_CSV in data.js, then redeploy once.
Later rows appear without redeploying (Google may take a few minutes).
Set each Drive file to "Anyone with the link can view". The published sheet is public.

## Deploy
Upload this folder to a GitHub repository, then on vercel.com choose Add New > Project,
import it, keep framework preset "Other" and click Deploy.
