## Assignment Solution: The Waitlist UI

#### Live Link: [https://waitlist-ui-next.vercel.app](https://waitlist-ui-next.vercel.app)

### Built With

- Next.js (App Router)
- TailwindCSS
- Hosted on **Vercel**

### Features

1. Single page with a centered card containing a form with fields "Email" and "Reason for requesting access".
1. Form Validation for _email_ and _reason_ fields on submitting and in real-time too.
1. On successful submission, the form disappears and a confirmation text comes up.
1. Mobile Responsive.

### Solution

- **Email:**
  - To check for valid email, I used this RegEx: `/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/`, which basically checks for an [*alphanumeric, underscore, hyphen, or a dot before*] the `@` symbol, then after the symbol, an [*alphanumeric, underscore, or hyphen*] can appear before the `.`, then finally an [*alphanumeric, underscore, or hyphen*] at the end.

  - Also, after checking if it is valid, I extract the domain from the given email address, and check against my list of `blockedDomains` to verify it doesn't belong to any of them:
    ```
    export const blockedDomains = [
    "gmail.com",
    "yahoo.com",
    "outlook.com",
    "hotmail.com",
    "aol.com",
    "icloud.com",
    "protonmail.com",
    ];
    ```

- **Reason:**
  - I just check if the string _(after removing the leading and trailing whitespaces)_ is empty or not, and then I check if its length is less than 20 characters.

### Challenges

The major challenge in this assignment was to ensure a smooth user experience while also accurately displaying errors.

I used subtle form outline colors to indicate the correctness of the input.

Also, showing the errors leads to layout shifts. So, I implemented smooth transition for the card to expand when an error message is rendered.

#### Thank you for your time.
