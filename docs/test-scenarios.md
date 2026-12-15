# Android test scenarios

## Scope and approach

Sauce Labs My Demo App `2.3.0` on a Pixel 7 AVD with Android 15/API 35. Exploration used Appium screenshots and UI hierarchies. The suite automates six cases. Each test begins in a fresh Appium session with cleared app data.

Use the official APK with the app UI in English. Start with cleared app data unless a case specifies a populated cart. Use synthetic data for login checks. Checkout exploration ends at shipping entry.

| ID | Scenario | Priority | Automation status |
| --- | --- | --- | --- |
| TC-001 | Verify product catalog | High | Automated in `catalog.spec.ts` |
| TC-002 | Verify product details and color selection | High | Automated in `catalog.spec.ts` |
| TC-003 | Add a product and verify cart details | High | Automated in `cart.spec.ts` |
| TC-004 | Remove the last product and verify the empty cart | High | Automated in `cart.spec.ts` |
| TC-005 | Verify required login fields | High | Automated in `login.spec.ts` |
| TC-006 | Verify quantity and cart total recalculation | High | Automated in `cart.spec.ts` |

### TC-001 — Product catalog

- **Precondition** — Launch the app from cleared data.
- **Steps** — Open the Products screen and inspect the exact `Sauce Labs Backpack` card.
- **Expected** — The Products heading and grid are displayed. The backpack card shows its name, a visible image, and `$29.99`.

### TC-002 — Product details and color

- **Precondition** — The Products grid is displayed.
- **Steps** — Tap the image on the exact `Sauce Labs Backpack` card. Read the product title, price, and quantity. Select the blue swatch.
- **Expected** — The details show `Sauce Labs Backpack`, `$29.99`, and a default quantity of `1`. Black, blue, gray, and green are available. The selection indicator moves from black to blue.

### TC-003 — Add one product and verify the cart

- **Precondition** — Start a clean Appium session and confirm that opening the cart shows `No Items`.
- **Steps** — Return to shopping, open the exact backpack card, verify its details, select blue, and tap Add to cart once. Open the cart.
- **Expected** — The selected swatch is blue before adding. The cart has one row for `Sauce Labs Backpack` with quantity `1` and unit price `$ 29.99`. The summary displays `1 Items` and `$ 29.99`.

### TC-004 — Remove the last product

- **Precondition** — Start from cleared app data. Open the backpack and add one from its product details.
- **Steps** — Open My Cart, verify one backpack, and tap Remove Item on its row.
- **Expected** — The `No Items` screen replaces the populated cart. Go Shopping is available.

### TC-005 — Required login fields

- **Precondition** — Start signed out with cleared app data and open Log In from the navigation menu.
- **Steps** — Confirm both fields are empty and submit. Enter a synthetic username and submit with the password blank.
- **Expected for blank inputs** — Login remains visible. The first submission shows `Username is required`. The second shows `Enter Password`.

### TC-006 — Quantity and total

- **Precondition** — Start from cleared app data with the backpack details open.
- **Steps** — Confirm quantity `1`, tap Increase item quantity, confirm quantity `2`, then add the product and open the cart.
- **Expected** — The cart shows one backpack row, quantity `2`, a unit price of `$29.99`, and `2 Items`. The total is `$59.98`, calculated as two units times the expected unit price in cents. This behavior was verified on the live app before automating it.

## Additional manual scenarios

| Scenario | Status | Expected result or observation |
| --- | --- | --- |
| Change cart quantity from one to two and back | Manually explored | The row quantity and item count changed to `2` with total `$ 59.98`, then returned to `1` with total `$ 29.99`. |
| Proceed to checkout while signed out | Manually explored | The app displayed Login before the shipping screen. |
| Submit a synthetic nonempty login pair during checkout | Manually explored | The app opened the shipping form in two exploratory sessions. The demo build's expected credential rejection policy remains unspecified. |
| Sort the catalog by price and name | Not executed | Verify order against the displayed prices or names and verify that the same products remain present. |
| Add different color variants or distinct products | Not executed | Verify independent cart rows, quantities, and the sum of all line amounts. |
| Checkout address, payment, and order confirmation | Not executed | Validate required fields and order totals with demo data once the expected behavior and scope are agreed. |

## Selector evidence

The catalog grid, toolbar cart, swatches, Add to cart, cart list, removal, and navigation to Login use accessibility IDs. Product and cart fields, login inputs, and validation messages use Android resource IDs. A scoped XPath finds the parent card by exact title, then resource IDs locate its image and price within that card. A second scoped XPath associates the generic selection indicator with a named swatch. The cart swatch also has a generic label. TC-003 asserts selection on the details screen and verifies identity and amounts in the cart.
