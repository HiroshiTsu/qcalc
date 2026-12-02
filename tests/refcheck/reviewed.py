# QCalc refcheck: the discrepancies that were looked at (12-02), and what each one is.
# category: libqalculate (an error of the engine's library or of its data), display (QCalc's own code shows it wrongly:
# the app or the bridge), reference (the reference here is not the right comparison), rule (QCalc's rule gives another
# answer than the reference's reading), limit (QCalc does not work it out: it shows no wrong value).
# A case listed here is reported but does not make the run fail. The engine and the patches are not changed for these
# without the owner (the owner decides).
REVIEWED = {
    'G14': ('libqalculate',
            'libqalculate 5.13.2 data/units.xml defines the horsepower as 745.699987158227022 W, with a 9 too many: '
            '550 ft·lbf/s = 550 × 0.3048 × 0.45359237 × 9.80665 = 745.69987158227022 W exactly. QCalc shows '
            '745.699987158227022 W as exact (=), wrong from the 7th digit (+1.6e−7). The upstream qalc gives the same. Fixed upstream after 5.13.2: commit 92ecde7 '
            '(2026-10-19, "Fix horsepower value (issue #1043)"), not in a release yet.'),
    'G13': ('libqalculate',
            'libqalculate defines mmHg as 1/760 atm (= 1 Torr = 133.322 368 421… Pa); the conventional millimetre of '
            'mercury is 13.5951 g/cm³ × 9.80665 m/s² × 1 mm = 133.322 387 415 Pa (NIST SP 811, ISO 80000-4). They differ '
            'from the 7th digit (1.4e−7); QCalc shows 15 digits. A definition in its data, the same in the upstream qalc. Changed '
            'upstream after 5.13.2 to 133.322387415 Pa: the same commit 92ecde7 (issue #1044), not in a release yet.'),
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
