/* Bản tiếng Anh của các ví dụ có hướng dẫn: [đề, gợi ý, lời giải] */
const EX = {
'1.1': [
 [`A body oscillates according to x = 6cos(4πt + π/3) cm (t in seconds). Find the amplitude, period, frequency, initial phase and the displacement at t = 0.`, `Compare with x = A cos(ωt + φ) to read A, ω and φ. Then use T = 2π/ω and f = 1/T.`, `A = 6 cm; ω = 4π rad/s ⇒ T = 2π/ω = 0.5 s; f = 1/T = 2 Hz; φ = π/3 rad. At t = 0: x = 6cos(π/3) = 3 cm.`],
 [`A body in simple harmonic motion has amplitude 10 cm and period 2 s. Find its maximum speed and maximum acceleration.`, `Find ω = 2π/T first, then v<sub>max</sub> = ωA and a<sub>max</sub> = ω²A.`, `ω = 2π/2 = π rad/s. v<sub>max</sub> = ωA = 10π ≈ 31.4 cm/s. a<sub>max</sub> = ω²A = 10π² ≈ 98.7 cm/s².`],
 [`In one period the body travels 40 cm. What is the amplitude?`, `How is the distance travelled in one period related to A?`, `S = 4A ⇒ A = 40/4 = 10 cm.`]],
'1.2': [
 [`A spring–mass system has m = 0.4 kg and k = 100 N/m. Find the period and the frequency.`, `Use T = 2π√(m/k).`, `T = 2π√(0.4/100) = 2π·0.0632 ≈ 0.40 s; f = 1/T ≈ 2.5 Hz.`],
 [`A simple pendulum 1 m long is at a place where g = 9.8 m/s². Find its period.`, `Use T = 2π√(l/g).`, `T = 2π√(1/9.8) ≈ 2.007 s ≈ 2 s.`],
 [`How must the length of a simple pendulum change for its period to double?`, `T is proportional to √l.`, `T ∝ √l, so to double T the length must be increased 4 times.`]],
'1.3': [
 [`A spring–mass system with k = 100 N/m oscillates with amplitude 10 cm. Find the mechanical energy, and the potential and kinetic energies when x = 5 cm.`, `W = ½kA² (convert cm to m). Kinetic energy = W − potential energy.`, `W = ½·100·0.1² = 0.5 J. At x = 0.05 m: potential energy = ½·100·0.05² = 0.125 J ⇒ kinetic energy = 0.5 − 0.125 = 0.375 J.`],
 [`A spring–mass system has m = 0.2 kg, k = 50 N/m and A = 10 cm. Find the speed when x = 6 cm.`, `Find W and the potential energy, deduce the kinetic energy, then v = √(2·kinetic energy/m).`, `W = ½·50·0.1² = 0.25 J; potential energy = ½·50·0.06² = 0.09 J; kinetic energy = 0.16 J ⇒ v = √(2·0.16/0.2) = √1.6 ≈ 1.26 m/s.`],
 [`At what displacement is the kinetic energy equal to the potential energy?`, `Both equal W/2.`, `½kx² = ½·(½kA²) ⇒ x² = A²/2 ⇒ x = ±A/√2 ≈ ±0.707A.`]],
'1.4': [
 [`A person carries a bucket of water and each step is 60 cm long. The natural period of the water in the bucket is 0.5 s. At what walking speed does the water slosh the most?`, `Resonance occurs when the period of the steps equals 0.5 s. Speed = distance per step / time per step.`, `T = 0.5 s ⇒ v = 0.6/0.5 = 1.2 m/s = 4.32 km/h.`],
 [`A system has a natural frequency of 2 Hz and is driven by forces of frequency 1.5 Hz, 2 Hz and 2.5 Hz. For which frequency is the amplitude greatest?`, `Compare f with f₀.`, `The amplitude is greatest when f = f₀ = 2 Hz (resonance).`]],
'2.1': [
 [`A sound wave with f = 50 Hz travels in air at v = 340 m/s. Find the wavelength.`, `λ = v/f.`, `λ = 340/50 = 6.8 m.`],
 [`A float rises 6 times in 15 s, and two successive wave crests are 2.4 m apart. Find the wave speed.`, `6 rises correspond to 5 periods.`, `5T = 15 s ⇒ T = 3 s; λ = 2.4 m ⇒ v = λ/T = 0.8 m/s.`],
 [`Two points on the line of propagation are 0.25 m apart and the wavelength is 1 m. Find the phase difference.`, `Δφ = 2πd/λ.`, `Δφ = 2π·0.25/1 = π/2 rad (in quadrature).`]],
'2.2': [
 [`A radio station broadcasts at 100 MHz. Find the wavelength in air (c = 3·10<sup>8</sup> m/s).`, `λ = c/f; convert MHz to Hz.`, `λ = 3·10<sup>8</sup>/10<sup>8</sup> = 3 m.`],
 [`Red light has λ = 0.75 µm. Find its frequency.`, `f = c/λ.`, `f = 3·10<sup>8</sup>/(0.75·10<sup>−6</sup>) = 4·10<sup>14</sup> Hz.`]],
'2.3': [
 [`Two in-phase sources A and B are 9 cm apart, f = 20 Hz and v = 40 cm/s. Find the number of maxima on AB.`, `Find λ = v/f, then solve −AB/λ < k < AB/λ.`, `λ = 2 cm; AB/λ = 4.5 ⇒ −4.5 < k < 4.5 ⇒ k = −4, …, 4 ⇒ 9 maxima.`],
 [`A point M has d<sub>1</sub> = 10 cm, d<sub>2</sub> = 13 cm and λ = 1.5 cm (two in-phase sources). Is M a maximum or a minimum?`, `Compute (d<sub>2</sub> − d<sub>1</sub>)/λ.`, `(13 − 10)/1.5 = 2 (an integer) ⇒ a maximum of order 2.`],
 [`Young's experiment: λ = 0.5 µm, a = 1 mm, D = 2 m. Find i; for an interference region of width L = 12.5 mm, count the bright and dark fringes.`, `i = λD/a; n = L/(2i) = m + p.`, `i = 0.5·10<sup>−6</sup>·2/10<sup>−3</sup> = 1 mm. n = 12.5/2 = 6.25 ⇒ m = 6, p = 0.25 < 0.5 ⇒ 13 bright fringes and 2m = 12 dark fringes.`]],
'2.4': [
 [`A string 1.2 m long, fixed at both ends, has 4 antinodes and f = 50 Hz. Find λ and v.`, `l = kλ/2 with k = the number of antinodes.`, `1.2 = 4·λ/2 ⇒ λ = 0.6 m; v = λf = 30 m/s.`],
 [`A string 0.9 m long, with one end fixed and one end free, has 3 antinodes. Find λ.`, `l = (2k + 1)λ/4, with the number of antinodes = k + 1.`, `3 antinodes ⇒ k = 2 ⇒ l = 5λ/4 ⇒ λ = 4·0.9/5 = 0.72 m.`],
 [`On a string with a standing wave, two adjacent nodes are 5 cm apart and f = 100 Hz. Find the wave speed.`, `The distance between two adjacent nodes is λ/2.`, `λ/2 = 5 cm ⇒ λ = 10 cm = 0.1 m ⇒ v = 0.1·100 = 10 m/s.`]],
'3.1': [
 [`Two charges q<sub>1</sub> = 2 µC and q<sub>2</sub> = −3 µC are 30 cm apart in air. Find the force between them and say whether it is attractive or repulsive.`, `Convert to C and m. The charges have opposite signs.`, `F = 9·10<sup>9</sup>·(2·10<sup>−6</sup>·3·10<sup>−6</sup>)/0.3² = 9·10<sup>9</sup>·6·10<sup>−12</sup>/0.09 = 0.6 N; it is attractive (opposite signs).`],
 [`How does the force change if the distance between two charges is tripled?`, `F ∝ 1/r².`, `F decreases 3² = 9 times.`],
 [`The two charges are placed in oil with ε = 2 (same distance). How does the force change?`, `ε is in the denominator.`, `The force decreases 2 times.`]],
'3.2': [
 [`A charge q = 2 µC in an electric field experiences a force F = 0.04 N. Find E.`, `E = F/q.`, `E = 0.04/(2·10<sup>−6</sup>) = 2·10<sup>4</sup> V/m.`],
 [`Find E at a point 20 cm from a charge Q = 4 nC in air.`, `E = kQ/r².`, `E = 9·10<sup>9</sup>·4·10<sup>−9</sup>/0.2² = 900 V/m.`],
 [`Two metal plates are 2 cm apart with a voltage of 100 V between them. Find E between the plates.`, `E = U/d.`, `E = 100/0.02 = 5000 V/m.`]],
'3.3': [
 [`An electron (q = −1.6·10<sup>−19</sup> C) moves 2 cm against the field lines in a uniform field E = 1000 V/m. Find the work done by the electric force.`, `Against E means d = −0.02 m; A = qEd.`, `A = (−1.6·10<sup>−19</sup>)·1000·(−0.02) = 3.2·10<sup>−18</sup> J (positive: the electron moves in the direction of the force on it).`],
 [`A 2 µC charge moves between two points with U = 50 V. Find the work done by the electric force.`, `A = qU.`, `A = 2·10<sup>−6</sup>·50 = 10<sup>−4</sup> J.`],
 [`E = 4000 V/m and two points are 0.5 cm apart along a field line. Find the voltage between them.`, `U = Ed.`, `U = 4000·0.005 = 20 V.`]],
'3.4': [
 [`A capacitor stores a charge of 6 µC when the voltage is 3 V. Find its capacitance.`, `C = Q/U.`, `C = 6·10<sup>−6</sup>/3 = 2·10<sup>−6</sup> F = 2 µF.`],
 [`A 10 µF capacitor is connected to a 12 V source. Find the energy stored.`, `W = ½CU².`, `W = ½·10·10<sup>−6</sup>·12² = 7.2·10<sup>−4</sup> J.`],
 [`For a parallel-plate capacitor, the distance between the plates is doubled (everything else unchanged). How does C change?`, `C ∝ 1/d.`, `C decreases 2 times.`]],
'4.1': [
 [`A current of 2 A flows through a wire for 30 s. Find the charge and the number of electrons passing through a cross-section.`, `q = It, N = q/e.`, `q = 2·30 = 60 C; N = 60/(1.6·10<sup>−19</sup>) = 3.75·10<sup>20</sup> electrons.`],
 [`A charge of 120 C passes through a cross-section in 1 minute. Find the current.`, `Convert 1 minute to 60 s.`, `I = q/t = 120/60 = 2 A.`],
 [`A copper wire has cross-section 1 mm², n = 8.5·10<sup>28</sup> m<sup>−3</sup> and I = 1 A. Find the drift speed of the electrons.`, `v = I/(nSe); convert S to m².`, `v = 1/(8.5·10<sup>28</sup>·10<sup>−6</sup>·1.6·10<sup>−19</sup>) ≈ 7.4·10<sup>−5</sup> m/s.`]],
'4.2': [
 [`A 6 Ω resistor is connected to a 12 V source. Find the current.`, `I = U/R.`, `I = 12/6 = 2 A.`],
 [`A copper wire has ρ = 1.7·10<sup>−8</sup> Ω·m, length 100 m and cross-section 1 mm². Find its resistance.`, `R = ρl/S; convert mm² to m².`, `R = 1.7·10<sup>−8</sup>·100/10<sup>−6</sup> = 1.7 Ω.`],
 [`Two resistors of 6 Ω and 3 Ω are connected in parallel. Find the equivalent resistance.`, `R = R<sub>1</sub>R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>).`, `R = 6·3/9 = 2 Ω.`]],
'4.3': [
 [`A source with ξ = 12 V and r = 1 Ω is connected to R = 5 Ω. Find the current and the terminal voltage.`, `I = ξ/(R + r), U = IR.`, `I = 12/6 = 2 A; U = IR = 10 V (or ξ − Ir = 12 − 2 = 10 V).`],
 [`When the circuit is open, what does a voltmeter across the source terminals read?`, `I = 0.`, `U = ξ − 0 = ξ: the voltmeter reads the emf.`],
 [`A source with ξ = 12 V and r = 1 Ω is short-circuited. Find the current.`, `R = 0.`, `I = ξ/r = 12 A.`]],
'4.4': [
 [`A lamp is rated 220 V – 100 W. Find its resistance and its rated current.`, `R = U²/P, I = P/U.`, `R = 220²/100 = 484 Ω; I = 100/220 ≈ 0.45 A.`],
 [`A 1000 W iron is used for 2 hours. Find the energy used in kWh.`, `A = P·t with P in kW.`, `A = 1 kW · 2 h = 2 kWh.`],
 [`A current of 2 A flows through a 10 Ω resistor for 60 s. Find the heat produced.`, `Q = I²Rt.`, `Q = 2²·10·60 = 2400 J.`]]
};
CH.forEach(c => c.lessons.forEach(l => (EX[l.id] || []).forEach((e, i) => { if (l.ex[i]) l.ex[i].en = e; })));
