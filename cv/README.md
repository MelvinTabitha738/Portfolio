# CV folder

The site shows whatever PDFs are in this folder. These two files are all it
needs:

    Melvin-Tabitha-CV.pdf       the full CV      (Open my CV)
    Melvin-Tabitha-Resume.pdf   the short resume (Open my resume)

## Updating the CV or resume

1. Make the new version in any tool you like (Word, Google Docs, Canva, or
   `python -P tools/generate_cv.py`) and export it as a PDF.
2. Save it here with exactly the same filename, replacing the old file.
3. Commit and push. Vercel redeploys, and visitors get the new file.

No code change is needed. The filenames are the only link between this
folder and the site, so keep them exactly as above, including the capital
letters. Visitors also see these names when they download.

The links have no `?v=` version numbers. Instead, `vercel.json` serves
`/cv/` with `Cache-Control: max-age=0, must-revalidate`, so browsers check
for a newer file on every visit and never show an outdated CV.
