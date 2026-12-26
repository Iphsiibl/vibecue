[简体中文](frontend.md) · **English** · [Open the design tool](https://iphsiibl.github.io/vibecue/?lang=en#design)

# How to ask a coding agent to make a page look better

Start with **who is using the page, what slows them down, and what they should see instead**. For example, “People open this dialog to copy instructions. Four steps run together, so they lose their place. Make the next step easy to spot.” Add one behavior that must stay intact to keep the change focused.

| What you notice | What to ask the agent to do |
| --- | --- |
| The text feels cramped. | Give each action its own paragraph. Leave more space between paragraphs than between lines. Test with the longest real example. |
| Nothing stands out. | Lead with the headline and one primary button. Keep secondary actions available as text links. |
| It looks like a generic template. | Show the actual product output in place of decorative artwork. Remove cards that repeat the same point and give the main image more room. |

**If you have screenshots**, remove private information and send the images with your prompt to an assistant that accepts images. Label them “Current page” and “Reference.” Point to the specific detail you want, such as “Use the gap between the reference headline and body text, but keep our colors.” With only a current screenshot, try a [visual review](https://iphsiibl.github.io/vibecue/?lang=en#single-ui-review) to find the biggest obstacle first.

**For a step-by-step redesign**, choose the output language in the [design studio](https://iphsiibl.github.io/vibecue/?lang=en#design), select a style and issues, then click **Use in a workflow**. The studio fills in your task and saves the visual instructions and requirements as editable constraints. Switching languages later changes the step prompts while preserving those fields as written.

## 1 · Give a cramped dialog room to breathe

Start with the [redesign workflow](https://iphsiibl.github.io/vibecue/?lang=en#ui-redesign), or send this request directly to your agent.

```text
Open the prompt dialog in the existing app. Load the longest prompt and capture the current view.
Then implement the changes below.

Readers need to follow each step and copy the original text. Separate the heading, usage tip,
and prompt body. Set the prompt like a short article. Use existing line breaks to form paragraphs,
increase line and paragraph spacing, and keep lines comfortably short on wide screens.
Review the text at normal zoom before adjusting letter spacing.

Move infrequent editing controls behind Edit. Keep saved drafts and the copy action intact.
Visual paragraph spacing must leave every character of the copied prompt unchanged.

Check at 1366×768 and 390×844. Scroll to the end and confirm the footer never covers the last line.
Edit a phrase, return to reading mode, copy the prompt, and verify the clipboard text.
Keep the changes local to this dialog. Show before and after views with identical content
and window sizes. Report any checks you could not run.
```

## 2 · Design the first screen of a new site

“Make it feel premium” can mean different things. A furniture studio might want a quiet product catalog. A scheduling tool might lead with an easy-to-read weekly roster. Here is a request for the furniture studio to use with the [website design workflow](https://iphsiibl.github.io/vibecue/?lang=en#web-design).

```text
Build the first screen of a site for an independent woodworking studio. Visitors want
to see the work and book a visit. They should immediately recognize a handmade chair.

Give the page the quiet feel of a product catalog. Use a warm white background,
dark type, and a large photograph that shows the wood grain. On desktop, place the headline
“A chair for everyday moments” and a short note on materials on the left. Make the chair
the focal point on the right. Use the existing brand fonts and real product photos.

Give only “Book a visit” a solid button and connect it to the existing booking flow.
Use a text link for “Browse our work.” Flag missing photos or booking links.
Never invent image credits, customer quotes, or a booking confirmation.

On mobile, put the headline first, then the photo, then the booking action.
Keep the backrest and seat visible in the crop. Test text wrapping, photo framing,
and link destinations on desktop and mobile. Reach the booking flow with a keyboard.
Show both rendered views and list anything unfinished or unverified.
```

## Ask for one focused revision

Compare the two versions at the same size. Tell your agent **what to keep, what still fails, and how to retest**. For example, use this follow-up if the desktop dialog looks right but the phone layout still hides content.

```text
Keep the desktop type size, paragraph spacing, and colors. At 390 pixels wide,
the last line is still hidden when I scroll to the bottom.
Change only the scrolling region and footer. Retest with the same long prompt,
then switch to Chinese to check button wrapping. Show before and after screenshots
at the same scroll position on mobile and confirm whether the desktop layout changed.
```

If several screens share the same problem, use the [design system workflow](https://iphsiibl.github.io/vibecue/?lang=en#ui-system) to align shared styles. For a smaller typography fix, try the [spacing prompt](https://iphsiibl.github.io/vibecue/?lang=en#single-spacing).
