# How to add your pictures

Put your picture files in this `images/` folder.

Then open the HTML file and find the comment that says `IMAGE ...`.
Replace the placeholder box with an `<img>` tag. Keep the same box, so the layout stays the same.

Example — before:

```html
<div class="img-slot img-slot--1x1">Add image 1:1 (460 × 460)</div>
```

Example — after:

```html
<div class="img-slot img-slot--1x1">
  <img src="images/hero.jpg" alt="Portrait of Alex Rivera">
</div>
```

The picture fills the box (`object-fit: cover`). Use a picture with the same ratio to avoid cropping.

## Picture sizes

| # | Where | Ratio | Size to make |
|---|-------|-------|--------------|
| 1 | Home hero | 1:1 | 920 × 920 px |
| 2–7 | Project cards (6) | 16:10 | 700 × 440 px |
| 8 | Project detail screenshot | 4:3 | 680 × 510 px |
| 9 | About profile photo | 3:4 | 600 × 800 px |

Extra: the resume button in `about.html` needs a PDF. Put the file in a `files/` folder,
then change `href="#"` to `href="files/Alex-Rivera-Resume.pdf"`.
