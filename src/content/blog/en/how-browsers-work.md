---
{
  "id": "how-browsers-work",
  "title": "How a browser works: what happens when you open a website",
  "category": "computers",
  "kind": "article",
  "date": "2026-12-15",
  "intro": "Sometimes less than a second passes between a click and the first words appearing on screen. How does a browser find the site and turn code into a page?",
  "tags": [
    "Browser",
    "DNS",
    "HTTPS"
  ]
}
---

When you watch YouTube, look up a homework question or play a game online, you often use a **browser**. Chrome, Yandex Browser, Firefox, Safari and Edge are all browsers.

## A courier and a translator

Imagine the internet as a huge city. Each building can hold several websites. As a **courier**, the browser picks up packages of files at the right address. As a **translator**, it turns the code inside into words, pictures, buttons and videos.

## Step 1. You enter an address

Type `https://example.org/` in the address bar or follow a link. That address is a **URL**. The part that says `example.org` is the domain name. It’s easy to remember, but the browser needs a numerical address to connect.

## Step 2. The browser looks up an IP address

An **IP address** might look like `192.0.2.1`. That’s an example for teaching. One site can have several addresses, and they can change.

**DNS** works like the contacts on your phone. You pick “Mum” and your phone finds her number. Unless it already has a saved answer, the browser uses DNS to find an IP address for `example.org`.

## Step 3. The browser sends a request

A **server** is a computer that answers requests. In plain English, the browser asks it something like this.

> Hi! Could you send me the home page, please?

The rules for this exchange are called **HTTP**. With `https://`, the browser first sets up an encrypted connection. **HTTPS** keeps people listening on the network from reading the messages. That matters when you enter a password.

## Step 4. The server replies

Usually the browser receives HTML first. It finds references to other files there and requests them separately. Think of the page as a house.

| Technology | Job | In a house |
| --- | --- | --- |
| HTML | Gives the page structure, including headings, text, pictures and buttons | Frame and walls |
| CSS | Sets colours, fonts, sizes and layout | Paint, wallpaper and furniture arrangement |
| JavaScript | Makes things happen, like updating a game score when you click | A lift that comes when you press a button |

If the server can’t find the page, it may send **404**. Check for a typing mistake. The page may have moved or been deleted.

## Step 5. The browser puts the page together

It’s a bit like building a LEGO model from instructions.

1. The browser reads **HTML** to find the parts.
2. It applies **CSS** and works out their sizes and positions.
3. It draws words, pictures and buttons. Turning code into a visible page is called **rendering**.
4. It runs **JavaScript**. Scripts can run while the page is taking shape or later, in response to a click.

That’s why you can sometimes read the headline while the photos are still loading.

## What the browser remembers

The **cache** stores files such as pictures and logos. Reusing them can make your second visit faster. It’s like keeping a favourite book at home to save a trip to the library.

**Cookies** are little notes a website leaves in your browser. One might contain your shopping basket number. When you return, the browser sends the number back so the site can find your items. A cookie can also help a site remember that you’ve signed in.

## Tabs

You can open ten sites in ten tabs. Browsers often divide the work among several processes. If one tab freezes, the rest usually keep working. Open pages use memory, so try closing spare tabs if your computer slows down.

## How your browser helps protect you

- A padlock or settings icon near the address lets you check the connection.
- Warnings alert you to possible danger.
- A pop-up blocker keeps many unwanted windows out of the way.

**Remember.** A sealed letter sent to the wrong address still reaches the wrong person. Even a fake website can use HTTPS. Check the address before entering a password. If the browser warns you or the connection is insecure, close the page and ask an adult for help.

## The journey in a couple of seconds

1. You enter the address.
2. The browser finds an IP address through DNS or a saved answer.
3. It sends a request.
4. The server sends HTML and responds to requests for styles, scripts and pictures.
5. The browser puts the page together and displays it.

## Try it yourself

Can you change the headline just for yourself?

1. On a computer, right-click this article’s title and choose **Inspect**. In many browsers **F12** also opens developer tools.
2. Find the highlighted `<h1>` in the Elements panel. Expand it if necessary.
3. Double-click the text between the tags, type “Kotik knows how browsers work” and press **Enter**.
4. Look at the title, then reload the page. Which title comes back?

You edited the copy in your tab. The server still has the original.

## Check yourself

1. What acts as the internet’s phone book?
2. What sets the colours and fonts?
3. What does a padlock tell you? Does it prove the site is genuine?
4. What does 404 mean?

<details class="callout">
<summary style="cursor:pointer"><strong>Answers</strong></summary>
<ol><li>DNS.</li><li>CSS.</li><li>The connection is encrypted. A fake site can have a padlock too.</li><li>The server couldn’t find the page at that address.</li></ol>
</details>

Now you know how a browser builds a page piece by piece. If a friend shows you a screenshot with an unbelievable headline, open the original article and compare the words.
