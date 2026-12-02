# QCalc refcheck: the discrepancies that were looked at (12-02), and what each one is.
# category: libqalculate (an error of the engine's library or of its data), display (QCalc's own code shows it wrongly:
# the app or the bridge), reference (the reference here is not the right comparison), rule (QCalc's rule gives another
# answer than the reference's reading), limit (QCalc does not work it out: it shows no wrong value).
# A case listed here is reported but does not make the run fail. The engine and the patches are not changed for these
# without the owner (the owner decides).
# (1.19.0) G13 (mmHg) and G14 (horsepower), libqalculate's data, are right since patches/libqalculate-5.13.2-units.patch (the owner's
# answer of 12-02 21:17): no longer listed here, so that the test checks them.
REVIEWED = {
    'F23': ('libqalculate',
            'integrate(1/(x^4+1), 0, infinity) gives an antiderivative with "+ C" (with decimals), not the value '
            'π/(2√2) ≈ 1.11072073453959. The reading is right (integrate(1 / (x⁴ + 1), 0, +∞)); the upstream qalc gives '
            'the same. integrate(1/(x^4+1), 0, 1) and integrate(1/(x^2+1), 0, infinity) are right.'),
    'F08': ('limit',
            'integrate(sin(x)/x, 0, 10): "Unable to integrate the expression", no value (the value is Si(10) ≈ '
            '1.65834759421887). The upstream qalc cannot either. No wrong value is shown.'),
    'F07': ('limit',
            'integrate(x^x, 0, 1): the numerical integration takes longer than the time limit of 20 s at 15 digits '
            '(engine under qemu on the test computer; with 10 digits it ends just within 20 s and gives 0.78343051, '
            'right). No wrong value; on a phone it is faster than under the emulator. The app says that the time limit '
            'stopped it.'),
    'H18': ('limit',
            '(1+1/10^10)^(10^10): the engine leaves the exact power (10000000001^10000000000 / 10000000000^10000000000, '
            'with "Floating point overflow"), and the app says "the number is too large". No wrong value.'),
    'H19': ('limit',
            '9^9^9 = 9^387420489 (369 693 100 digits): the engine leaves the power, and the app says "the number is too large". '
            'No wrong value.'),
}
