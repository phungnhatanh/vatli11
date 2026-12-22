/* Bản tiếng Anh của phần "Kiến thức cần nhớ" */
const KN = {
'1.1': `<div class="prose">
<h3>1. Mechanical oscillation</h3>
<p>A mechanical oscillation is a motion that <b>repeats</b> itself about an <b>equilibrium position</b>. Examples: a pendulum clock, a swinging hammock, a vibrating guitar string.</p>
<h3>2. Characteristic quantities</h3>
<ul><li><b>Displacement x</b>: how far the body is from the equilibrium position (m or cm).</li>
<li><b>Amplitude A</b>: the maximum magnitude of the displacement.</li>
<li><b>Period T</b> (s): the time for one complete oscillation. <b>Frequency f</b> (Hz): the number of oscillations per second.</li></ul>
${FM('f = ' + F('1', 'T') + '  ;  ω = ' + F('2π', 'T') + ' = 2πf', 'ω: angular frequency (rad/s)')}
<h3>3. Equation of simple harmonic motion (SHM)</h3>
${FM('x = A cos(ωt + φ)', '(ωt + φ) is the phase; φ is the initial phase (rad)')}
${FM('v = −ωA sin(ωt + φ)  ;  a = −ω²x', 'v<sub>max</sub> = ωA ; a<sub>max</sub> = ω²A')}
<div class="note tip"><b>Tip:</b> in one period the body travels <b>4A</b>; in half a period <b>2A</b>. At the equilibrium position |v| is maximum and a = 0. At an extreme position v = 0 and |a| is maximum.</div>
<h3>4. Phase difference</h3>
<p>Two oscillations of the same period have a phase difference Δφ = 2π·Δt/T. Δφ = 0: <b>in phase</b>; Δφ = π: <b>in antiphase</b>; Δφ = π/2: <b>in quadrature</b>.</p></div>`,

'1.2': `<div class="prose">
<h3>1. Spring–mass system</h3>
<p>A body of mass m is attached to a spring of spring constant k and oscillates on a smooth horizontal surface. The restoring force is F = −kx, so the body performs SHM with</p>
${FM('ω = ' + SQ(F('k', 'm')) + '  ;  T = 2π' + SQ(F('m', 'k')), 'larger m → larger T; larger k → smaller T')}
<h3>2. Simple pendulum (small angles, θ<sub>0</sub> ≲ 10°)</h3>
${FM('T = 2π' + SQ(F('l', 'g')), 'g ≈ 9.8 m/s²')}
<ul><li>T does <b>not depend</b> on the mass or (for small angles) on the amplitude.</li><li>T increases when the length l increases; T decreases when g increases (a pendulum swings faster where g is larger).</li></ul>
<div class="note tip"><b>Application:</b> measuring the free-fall acceleration with a pendulum: g = 4π²l/T². Prospecting for minerals, since g varies from place to place.</div></div>`,

'1.3': `<div class="prose">
${FM('K = ½mv²  ;  U = ½kx²', 'K: kinetic energy; U: potential energy (spring)')}
${FM('W = K + U = ½kA² = ½mω²A² = constant', 'when friction is neglected')}
<ul><li>At the equilibrium position: U = 0 and K = W (maximum).</li><li>At an extreme position (x = ±A): K = 0 and U = W.</li>
<li>Kinetic and potential energy vary periodically with <b>period T/2</b> (frequency 2f); the mechanical energy stays constant.</li>
<li>When K = U, x = ±A/√2.</li></ul>
<div class="note">The mechanical energy is proportional to the square of the amplitude: doubling A makes W four times larger.</div></div>`,

'1.4': `<div class="prose">
<h3>1. Damped oscillation</h3><p>Because of resistive forces, the <b>mechanical energy and the amplitude decrease</b> with time. Applications: car shock absorbers, tuned mass dampers that protect tall buildings.</p>
<h3>2. Forced oscillation</h3><p>Oscillation under a periodic external force. In the steady state the frequency of the oscillation equals the frequency of the force; the amplitude depends on the amplitude of the force and on how far f is from f<sub>0</sub>.</p>
<h3>3. Resonance</h3>
${FM('f = f<sub>0</sub>  ⇒  maximum amplitude', 'f<sub>0</sub>: natural frequency of the system')}
<ul><li><b>Useful:</b> the body of a guitar, horns and flutes; tuning circuits in radios.</li><li><b>Harmful:</b> bridges and tall buildings shaking violently in the wind or when people march in step (the Millennium Bridge, London, 2000).</li></ul>
<div class="note tip">Water sloshes most in a bucket when the period of the footsteps equals the natural period of the water (resonance).</div></div>`,

'2.1': `<div class="prose">
<h3>1. Mechanical waves</h3><p>A mechanical wave is an oscillation that propagates through a medium. A wave <b>transfers energy and phase of oscillation</b>; the particles of the medium only oscillate about their equilibrium positions and are not carried along. Mechanical waves cannot travel through a vacuum.</p>
<h3>2. Characteristics</h3>
<ul><li>The <b>amplitude A</b>, <b>period T</b> and <b>frequency f</b> of the wave are those of the source.</li><li>The <b>wavelength λ</b> is the distance the wave travels in one period; it is also the shortest distance between two points oscillating in phase.</li></ul>
${FM('λ = vT = ' + F('v', 'f') + '  ⇔  v = λf', 'v: wave speed (depends on the medium)')}
${FM('Δφ = ' + F('2πd', 'λ'), 'phase difference of two points on the line of propagation a distance d apart')}
<h3>3. Transverse and longitudinal waves</h3>
<table class="t"><tr><th></th><th>Transverse wave</th><th>Longitudinal wave</th></tr><tr><td>Particles oscillate</td><td>perpendicular to the direction of propagation</td><td>parallel to the direction of propagation</td></tr><tr><td>Examples</td><td>waves on a string, water surface waves, electromagnetic waves</td><td>sound in air, waves on a spring</td></tr><tr><td>Travel in</td><td>solids, on the surface of liquids</td><td>solids, liquids, gases</td></tr></table>
<h3>4. Wave intensity</h3>${FM('I = ' + F('E', 'S·t') + ' = ' + F('P', 'S'), 'unit W/m²')}
<div class="note tip">For a point source the energy spreads over a sphere: the intensity decreases in proportion to the inverse square of the distance.</div></div>`,

'2.2': `<div class="prose">
<ul><li>An electromagnetic wave is a propagation of <b>varying electric and magnetic fields</b> through space; the two fields are perpendicular to each other and to the direction of propagation ⇒ it is a <b>transverse wave</b>.</li>
<li>It travels in a <b>vacuum</b> at c = 3·10<sup>8</sup> m/s.</li></ul>
${FM('c = λf', 'in a vacuum')}
<h3>The electromagnetic spectrum (wavelength decreasing →)</h3>
<p>Radio waves → Infrared → Visible light (0.38–0.76 µm) → Ultraviolet → X-rays → Gamma rays.</p>
<div class="note tip">The shorter the wavelength, the higher the frequency, the larger the photon energy and the stronger the penetrating power (X-rays, gamma rays).</div>
<p>Use the experiment below: slide the wavelength bar to see the region of the spectrum and its applications.</p></div>`,

'2.3': `<div class="prose">
<h3>1. Interference of water waves</h3>
<p>Two <b>coherent</b> sources have the same direction of oscillation, the same frequency and a constant phase difference. Let d<sub>1</sub> and d<sub>2</sub> be the distances from M to two in-phase sources.</p>
${FM('Maximum: d<sub>2</sub> − d<sub>1</sub> = kλ')}${FM('Minimum: d<sub>2</sub> − d<sub>1</sub> = (k + ½)λ', 'k is an integer')}
<ul><li>The distance between two adjacent maxima (or minima) on the segment joining the sources is <b>λ/2</b>.</li>
<li>Number of maxima on AB: −AB/λ < k < AB/λ. Number of minima: −AB/λ − ½ < k < AB/λ − ½.</li></ul>
<h3>2. Interference of light (Young)</h3>
${FM('i = ' + F('λD', 'a'), 'bright fringe: x = k·i ; dark fringe: x = (k + ½)·i')}
<div class="note"><b>Counting fringes in a region of width L (central fringe in the middle):</b> take n = L/(2i) = m + p (m the integer part, p the fractional part).<br>• Number of bright fringes N<sub>b</sub> = 2m + 1.<br>• Number of dark fringes N<sub>d</sub> = 2m + 2 if p ≥ 0.5; N<sub>d</sub> = 2m if p < 0.5.</div></div>`,

'2.4': `<div class="prose">
<p>A standing wave is produced by the interference of an incident wave and its reflection along the same line. A <b>node</b> is a point at rest. An <b>antinode</b> is a point oscillating with maximum amplitude.</p>
<ul><li>Two adjacent nodes (or antinodes) are <b>λ/2</b> apart; a node and the nearest antinode are <b>λ/4</b> apart.</li><li>A fixed end is a node; a free end is an antinode.</li></ul>
${FM('Both ends fixed: l = k·' + F('λ', '2') + '  (k antinodes, k + 1 nodes)')}
${FM('One end fixed, one end free: l = (2k + 1)·' + F('λ', '4'), '(k + 1 antinodes, k + 1 nodes)')}
<div class="note tip">The wave speed on the string is v = λf. The time between two successive moments when the string is straight is T/2.</div></div>`,

'3.1': `<div class="prose">
<p>There are two kinds of electric charge: positive and negative. <b>Like charges repel, unlike charges attract.</b> A body becomes charged by friction (electrons move from one body to the other), by contact, or by induction.</p>
${FM('F = k' + F('|q<sub>1</sub>q<sub>2</sub>|', 'ε r²'), 'k = 9·10<sup>9</sup> N·m²/C² ; ε = 1 in vacuum/air')}
<ul><li>Direction: along the line joining the charges. Magnitude proportional to |q<sub>1</sub>q<sub>2</sub>| and <b>inversely proportional to r²</b>.</li>
<li>In a dielectric (ε > 1) the force is ε times smaller.</li></ul>
<div class="note tip">Unit conversions: 1 µC = 10<sup>−6</sup> C; 1 nC = 10<sup>−9</sup> C; 1 cm = 10<sup>−2</sup> m.</div></div>`,

'3.2': `<div class="prose">
<p>An electric field is the region of space around a charge that <b>transmits the electric force</b> to other charges placed in it.</p>
${FM('E = ' + F('F', 'q') + '  (N/C = V/m)', 'E has the direction of F if q > 0, the opposite direction if q < 0')}
${FM('E = k' + F('|Q|', 'ε r²'), 'point charge Q')}
<ul><li><b>Field lines</b>: the tangent at each point has the direction of E. They start on positive charges and end on negative charges; they never cross; where they are denser E is larger.</li>
<li><b>Uniform field</b> (between two parallel charged plates of opposite sign): parallel, equally spaced field lines, E = U/d.</li>
<li>Several charges: <b>principle of superposition</b> E = E<sub>1</sub> + E<sub>2</sub> + … (vector sum).</li></ul></div>`,

'3.3': `<div class="prose">
${FM('A = qEd', 'd: projection of the displacement on the field line (along E: d > 0)')}
<ul><li>The work of the electric force <b>does not depend on the path</b>, only on the start and end points (a conservative force).</li>
<li>The work of the electric force equals the decrease in potential energy: A = W<sub>M</sub> − W<sub>N</sub>.</li>
<li>Potential at M: V<sub>M</sub> = W<sub>M</sub>/q (unit V).</li></ul>
${FM('U<sub>MN</sub> = V<sub>M</sub> − V<sub>N</sub> = ' + F('A<sub>MN</sub>', 'q') + '  ;  U = Ed', '1 V = 1 J/1 C')}
<div class="note tip">A positive charge moves from high potential to low potential (along the field lines); a negative charge does the opposite.</div></div>`,

'3.4': `<div class="prose">
<p>A capacitor consists of two conductors (plates) placed close together and separated by a dielectric. It is used to store and release charge (camera flashes, electronic circuits).</p>
${FM('C = ' + F('Q', 'U') + '  (F)', '1 µF = 10<sup>−6</sup> F ; 1 nF = 10<sup>−9</sup> F ; 1 pF = 10<sup>−12</sup> F')}
${FM('C = ' + F('ε S', '4π k d'), 'parallel-plate capacitor: S plate area, d plate separation (ε<sub>0</sub> = 1/(4πk) ≈ 8.85·10<sup>−12</sup> F/m)')}
${FM('W = ½CU² = ½QU = ' + F('Q²', '2C'))}
<div class="note">The capacitance depends only on the construction of the capacitor (S, d, ε), not on Q or U.</div></div>`,

'4.1': `<div class="prose"><p>An electric current is the <b>ordered</b> flow of charge carriers (free electrons in metals, ions in solutions).</p>
${FM('I = ' + F('Δq', 'Δt') + '  (A)', '1 A = 1 C/s ; q = I·t')}
<ul><li>Conventional direction: the direction of motion of positive charges, <b>opposite</b> to the motion of the electrons.</li>
<li>Number of electrons through a cross-section: N = q/|e| with |e| = 1.6·10<sup>−19</sup> C.</li></ul>
${FM('I = n S |e| v', 'n: number density of carriers (m<sup>−3</sup>); S: cross-section; v: drift speed')}
<div class="note tip">The drift speed of electrons is very small (about 10<sup>−4</sup> m/s), yet a lamp lights up at once because the electric field spreads through the wire extremely fast.</div></div>`,

'4.2': `<div class="prose">${FM('R = ' + F('U', 'I') + '  ⇔  I = ' + F('U', 'R'), 'unit Ω (1 Ω = 1 V/A)')}
${FM('R = ρ' + F('l', 'S'), 'ρ: resistivity (Ω·m); l: length; S: cross-section')}
<table class="t"><tr><th></th><th>In series</th><th>In parallel</th></tr><tr><td>Current</td><td>I = I<sub>1</sub> = I<sub>2</sub></td><td>I = I<sub>1</sub> + I<sub>2</sub></td></tr><tr><td>Voltage</td><td>U = U<sub>1</sub> + U<sub>2</sub></td><td>U = U<sub>1</sub> = U<sub>2</sub></td></tr><tr><td>Resistance</td><td>R = R<sub>1</sub> + R<sub>2</sub></td><td>1/R = 1/R<sub>1</sub> + 1/R<sub>2</sub></td></tr></table>
<div class="note">The U–I graph of a metallic conductor (constant temperature) is a straight line through the origin whose slope is R.</div></div>`,

'4.3': `<div class="prose"><p>A source creates and maintains a voltage between its terminals by doing work to separate charges.</p>
${FM('ξ = ' + F('A', 'q') + '  (V)', 'electromotive force (emf): the work done by non-electric forces per 1 C passing through the source')}
${FM('I = ' + F('ξ', 'R + r') + '  ;  U = ξ − Ir', 'U: terminal voltage (also the voltage across the external circuit)')}
<ul><li>Open circuit (I = 0): U = ξ. Short circuit (R = 0): I = ξ/r, very large and dangerous.</li><li>Efficiency of the source: H = U/ξ = R/(R + r).</li></ul></div>`,

'4.4': `<div class="prose">${FM('A = UIt  ;  P = ' + F('A', 't') + ' = UI', 'units J and W (1 W = 1 J/s)')}
${FM('P = I²R = ' + F('U²', 'R') + '  ;  Q = I²Rt', "Joule–Lenz law")}
<ul><li>A lamp marked 220 V – 100 W works normally at 220 V with a power of 100 W.</li><li>Household energy: 1 kWh = 1000 W · 3600 s = 3.6·10<sup>6</sup> J.</li></ul>
<div class="note tip">Saving electricity: use low-power appliances (LED lamps) and switch them off when not in use.</div></div>`
};
CH.forEach(c => c.lessons.forEach(l => { if (KN[l.id]) l.en.html = KN[l.id]; }));
