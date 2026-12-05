Photographs and film posters, named after their slot in content/site.ts (hero.jpg, studio.jpg,
service-*.jpg, audience-*.jpg, process.jpg, faq.jpg, services.jpg). Today every file here is a
PLACEHOLDER: licensed stock (content/credits.ts), shown with the tag "(Representative image)",
credited on /credits and kept out of image search (X-Robots-Tag in next.config.js).
Photographs are 2560 px wide (the largest size the site serves), JPG at quality about 85.
A film's poster is the film's exact first frame, at the film's own size.
To replace one, overwrite the file, update its imageAlt in content/site.ts and delete its entry in
content/credits.ts. Optimised copies are cached for 31 days under the file name: clear
.next/cache/images when deploying a replacement, or give it a new name and update its path.
See ../../README.md ("Photographs & films").
