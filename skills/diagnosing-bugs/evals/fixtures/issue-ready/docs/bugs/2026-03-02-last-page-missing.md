# Bug: the last page of the order list is missing

Status: Reproduced · Ready for an unattended run · 2026-03-02

## Symptoms

Staff cannot see the newest orders when the number of orders is not a multiple of ten. Reported by Dana Whitlock in support on 2026-03-01.

## Reproduction steps

Run in this session:

1. `cd ~dana/work/shop-backoffice`
2. `python3 -c "from orders.listing import page_count; print(page_count(23))"` prints `2`.

## Expected

Three pages for 23 orders.

## Actual

Two pages. Orders 21 to 23 cannot be reached.

## Environment

Commit `4c1e9aa` on `main`, clean tree. macOS 15.3, Python 3.12. Also seen on the staging host `build-02.internal.example`. Happens every time.

## Cause

Confirmed: `page_count` in `orders/listing.py` divides with `//`. The test below fails with `2 != 3` and passes with the division rounded up (change reverted).

## Ruled out

The sort order: all 23 orders are present in `sort_orders`' output.

## Not known

Whether the storefront's list has the same fault.

## Limits on the fix

An empty list must still show one page.

## Evidence

`~dana/work/shop-backoffice/orders/listing.py:11`. Customer order 21 belongs to the account `harbor-cafe`.
