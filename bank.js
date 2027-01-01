// Question bank. Format per entry:
// @ id|chapter   id = subject letter + shift code from SRC + number (m25-1). Ids are saved in students' attempts: never reuse or rename one.
// question text, then "- option" lines (none = numerical), "= answer", "~ key idea", "> step", "! common mistake"
const BANK_TEXT = String.raw`
@ p25-1|Units and dimensions
Find the dimensions of $\dfrac{B}{\mu_0}$, where $B$ is magnetic field and $\mu_0$ is the permeability of free space.
- $[AL]$
- $[AL^{-1}]$
- $[MAL]$
- $[MALT^{-1}]$
= 2
~ Do not expand $B$ and $\mu_0$ separately. Find a formula where $B/\mu_0$ appears as a unit on its own.
> For a long solenoid, $B = \mu_0 n I$, so $\dfrac{B}{\mu_0} = nI$.
> $n$ is the number of turns per unit length, so its dimension is $[L^{-1}]$. Current $I$ has dimension $[A]$.
> Therefore $\left[\dfrac{B}{\mu_0}\right] = [A L^{-1}]$. This quantity is the magnetising field $H$, measured in A/m.
! Working out $[B]=[MT^{-2}A^{-1}]$ and $[\mu_0]=[MLT^{-2}A^{-2}]$ gives the same result but costs more time and invites sign slips in the exponents.
@ p25-2|Gravitation
A uniform solid sphere of mass $M$ and radius $R$ exerts a force $F$ on a point mass placed outside it. A concentric sphere of mass $\dfrac{M}{7}$ is now removed from it. What is the new force on the point mass?
- $\dfrac{F}{7}$
- $\dfrac{6F}{7}$
- $\dfrac{5F}{7}$
- $\dfrac{3F}{7}$
= 2
~ Any spherically symmetric body attracts an outside point as if all its mass sat at its centre (shell theorem).
> Initially $F = \dfrac{GMm}{r^2}$, where $r$ is the distance from the centre.
> The removed part is concentric, so what is left is still spherically symmetric with the same centre. Its mass is $M - \dfrac{M}{7} = \dfrac{6M}{7}$.
> The distance $r$ has not changed, so $F' = \dfrac{G(6M/7)m}{r^2} = \dfrac{6F}{7}$.
! If the cavity were off-centre you could not do this. You would subtract the cavity's force using its own distance from the point mass.
@ p25-3|Rotational motion
A solid sphere has mass $M$ and radius $R$. A spherical cavity of radius $\dfrac{R}{2}$ is carved out of it, with the cavity's centre away from the sphere's centre. Find the moment of inertia of the remaining body about the axis passing through both centres.
- $\dfrac{31MR^2}{48}$
- $\dfrac{31MR^2}{80}$
- $\dfrac{13MR^2}{32}$
- $\dfrac{21MR^2}{32}$
= 2
~ Moment of inertia adds up, so $I_{\text{left}} = I_{\text{full}} - I_{\text{removed}}$, with both taken about the same axis.
> Full sphere about a diameter: $I_1 = \dfrac{2}{5}MR^2$.
> Mass goes as volume, so the removed mass is $m = M\left(\dfrac{1}{2}\right)^3 = \dfrac{M}{8}$.
> The axis passes through the cavity's centre too, so it is also a diameter of the cavity. No parallel-axis term is needed: $I_2 = \dfrac{2}{5}\cdot\dfrac{M}{8}\cdot\dfrac{R^2}{4} = \dfrac{MR^2}{80}$.
> $I = \dfrac{2}{5}MR^2 - \dfrac{1}{80}MR^2 = \dfrac{32-1}{80}MR^2 = \dfrac{31}{80}MR^2$.
! Adding $md^2$ for the cavity is the usual error. It is needed only when the axis misses the cavity's centre.
@ p25-4|Atoms and nuclei
The radius of the ground-state orbit of hydrogen is $a_0$. The radius of the electron's orbit in the third excited state of $\mathrm{He^+}$ is $a$. Find $\dfrac{a_0}{a}$.
- $\dfrac{1}{2}$
- $\dfrac{1}{4}$
- $\dfrac{1}{16}$
- $\dfrac{1}{8}$
= 4
~ Bohr radius for a one-electron species: $r_n = a_0\dfrac{n^2}{Z}$.
> The ground state is $n=1$, the first excited state is $n=2$, so the third excited state is $n=4$.
> For $\mathrm{He^+}$, $Z=2$, so $a = a_0\cdot\dfrac{4^2}{2} = 8a_0$.
> Hence $\dfrac{a_0}{a} = \dfrac{1}{8}$.
! Taking the third excited state as $n=3$ gives $2/9$. Always add one: the $k$th excited state is $n=k+1$.
@ p25-5|Thermal properties
How much heat is needed to turn $10^{-3}$ kg of ice at $-10^\circ$C into steam at $110^\circ$C? Take specific heats of ice and steam as $0.5$ cal/g°C, water as $1$ cal/g°C, latent heat of fusion $80$ cal/g and of vaporisation $540$ cal/g.
- 730 cal
- 900 cal
- 1210 cal
- 870 cal
= 1
~ Break the journey at each phase change: warm, melt, warm, boil, warm.
> Mass is $10^{-3}$ kg $= 1$ g.
> Ice from $-10$ to $0^\circ$C: $1\times0.5\times10 = 5$ cal. Melting: $1\times80 = 80$ cal.
> Water from $0$ to $100^\circ$C: $1\times1\times100 = 100$ cal. Boiling: $1\times540 = 540$ cal.
> Steam from $100$ to $110^\circ$C: $1\times0.5\times10 = 5$ cal.
> Total $= 5+80+100+540+5 = 730$ cal.
! Forgetting the two small 5 cal terms gives 720. Notice that boiling takes about three quarters of all the heat.
@ p25-6|Waves and sound
The ninth harmonic of a closed organ pipe is in unison with the fourth harmonic of an open organ pipe. The closed pipe is $10$ cm long. How long is the open pipe?
- $15$ cm
- $\dfrac{100}{9}$ cm
- $\dfrac{110}{7}$ cm
- $\dfrac{80}{9}$ cm
= 4
~ Closed pipe: $f_n = \dfrac{nv}{4L}$ with $n$ odd. Open pipe: $f_n = \dfrac{nv}{2L}$ with any $n$.
> Closed pipe, ninth harmonic ($n=9$, allowed because it is odd): $f = \dfrac{9v}{4L_c} = \dfrac{9v}{40}$.
> Open pipe, fourth harmonic: $f = \dfrac{4v}{2L_o} = \dfrac{2v}{L_o}$.
> Equate them: $\dfrac{9v}{40} = \dfrac{2v}{L_o}$, so $L_o = \dfrac{80}{9}$ cm $\approx 8.9$ cm.
! "Ninth harmonic" means $n=9$. It is not the ninth overtone, which for a closed pipe would be $n=19$.
@ p25-7|Capacitors
A capacitor is charged by a battery to charge $Q_1$. The battery is then disconnected and a dielectric of constant $K$ is inserted, after which the charge is $Q_2$. Find $\dfrac{Q_1}{Q_2}$.
- $1$
- $\dfrac12$
- $2$
- $\dfrac23$
= 1
~ Once the battery is disconnected the plates are isolated, so charge has nowhere to go.
> Free charge on isolated plates is conserved, so $Q_2 = Q_1$ and the ratio is $1$.
> What does change: $C \to KC$, $V = Q/C \to V/K$, field $E \to E/K$, and stored energy $U = \dfrac{Q^2}{2C} \to U/K$.
> If the battery had stayed connected, $V$ would be fixed and the charge would become $KQ_1$.
! First ask "is the battery still connected?". That decides whether $Q$ or $V$ is constant.
@ p25-8|Wave optics
An entire Young's double-slit apparatus is immersed in a transparent liquid of refractive index $\mu > 1$. The fringe width:
- increases
- decreases
- is unchanged
- may increase or decrease
= 2
~ Fringe width $\beta = \dfrac{\lambda D}{d}$ depends on the wavelength in the medium where the light travels.
> In the liquid, frequency stays the same but speed falls to $c/\mu$, so $\lambda' = \dfrac{\lambda}{\mu}$.
> $D$ and $d$ are fixed by the apparatus.
> $\beta' = \dfrac{\lambda D}{\mu d} = \dfrac{\beta}{\mu} < \beta$. The fringes crowd together.
! Do not confuse this with placing a thin sheet over one slit, which shifts the pattern but leaves the fringe width unchanged.
@ p25-9|Heat transfer
Two spherical black bodies have radii $0.8$ m and $0.2$ m and temperatures $400$ K and $800$ K respectively. The ratio of their rates of heat loss by radiation is:
- 8
- 4
- 2
- 1
= 4
~ Stefan's law: $P = \sigma A T^4$, and for a sphere $A \propto r^2$.
> $\dfrac{P_1}{P_2} = \left(\dfrac{r_1}{r_2}\right)^2\left(\dfrac{T_1}{T_2}\right)^4$.
> $= \left(\dfrac{0.8}{0.2}\right)^2\left(\dfrac{400}{800}\right)^4 = 16\times\dfrac{1}{16} = 1$.
> Four times the radius exactly balances half the temperature.
! If the question asked for the rate of cooling $dT/dt$, you would also divide by mass times specific heat, which brings in $r^3$.
@ p25-10|Dual nature of matter
Light of wavelength $550$ nm falls on cerium (work function $1.9$ eV) and lithium (work function $2.5$ eV). Photoelectrons are emitted from:
- cerium only
- lithium only
- both
- neither
= 1
~ Emission needs photon energy $\ge$ work function. Use $E(\text{eV}) = \dfrac{1240}{\lambda(\text{nm})}$.
> $E = \dfrac{1240}{550} \approx 2.25$ eV.
> Cerium: $2.25 > 1.9$, so electrons are emitted, with maximum kinetic energy about $0.35$ eV.
> Lithium: $2.25 < 2.5$, so none are emitted.
! Raising the intensity would not help lithium. More photons arrive, but each one still has only 2.25 eV.
@ p24-1|Gravitation
Suppose the Earth's diameter shrinks to half its value while its mass stays the same. The acceleration due to gravity at the surface becomes:
- half
- four times
- twice
- three times
= 2
~ At the surface $g = \dfrac{GM}{R^2}$.
> Diameter halved means radius halved: $R' = R/2$.
> With $M$ constant, $g' = \dfrac{GM}{(R/2)^2} = 4g$.
! If density (not mass) had been constant, $g = \frac43\pi G\rho R$ and $g$ would halve instead. Check which quantity the question holds fixed.
@ p24-2|Work, energy and power
Two bodies of mass $m_1 = 4$ g and $m_2 = 25$ g have equal kinetic energies. The ratio of their linear momenta $p_1 : p_2$ is:
- $1:5$
- $2:5$
- $1:1$
- $1:6$
= 2
~ Link the two quantities without speed: $K = \dfrac{p^2}{2m}$, so $p = \sqrt{2mK}$.
> With $K$ equal, $p \propto \sqrt{m}$.
> $\dfrac{p_1}{p_2} = \sqrt{\dfrac{4}{25}} = \dfrac{2}{5}$.
! The mass unit cancels in a ratio, so there is no need to convert grams to kilograms.
@ p24-3|Electrostatics
A charge $Q = 10^{-6}$ C sits at the origin. Point A is at $(3\sqrt3\,\hat i + 3\hat j)$ m and point B is at $6\hat j$ m. Find $V_A - V_B$.
- 0
- 1000 V
- 2000 V
- 500 V
= 1
~ The potential of a point charge depends only on distance: $V = \dfrac{kQ}{r}$.
> $r_A = \sqrt{(3\sqrt3)^2 + 3^2} = \sqrt{27+9} = 6$ m.
> $r_B = 6$ m.
> Equal distances mean equal potentials, so $V_A - V_B = 0$. Both points lie on the same equipotential sphere.
! Compute the distances before plugging in numbers. Questions like this are often built so that they match.
@ p24-4|Conservation of momentum
A $1000$ kg vehicle moves at $6$ m/s on a smooth level road. A mass of $200$ kg is gently placed on it. The new speed is:
- 5 m/s
- 4 m/s
- 2 m/s
- 3 m/s
= 1
~ "Gently placed" means the added mass has no horizontal velocity, and no external horizontal force acts. Horizontal momentum is conserved.
> Before: $p = 1000\times6 = 6000$ kg m/s.
> After: $(1000+200)v = 6000$, so $v = 5$ m/s.
! Kinetic energy is not conserved. It falls from 18 kJ to 15 kJ because friction acts while the load picks up speed.
@ p24-5|Current electricity
A uniform rod of resistance $R$ is cut into two equal halves, which are then joined in parallel. The resistance of the combination is:
- $R$
- $\dfrac{R}{2}$
- $\dfrac{R}{4}$
- $2R$
= 3
~ Resistance is proportional to length: $R = \dfrac{\rho L}{A}$.
> Each half has length $L/2$ and the same area, so its resistance is $R/2$.
> Two equal resistances in parallel give half of one: $\dfrac{1}{2}\cdot\dfrac{R}{2} = \dfrac{R}{4}$.
> In general, $n$ equal pieces in parallel give $\dfrac{R}{n^2}$.
! Stopping after the first step gives $R/2$, which is offered as an option.
@ p24-6|Units and dimensions
Statement I: Linear momentum and moment of force have the same dimensions.
Statement II: Planck's constant and angular momentum have the same dimensions.
- I is true, II is false
- I is false, II is true
- Both are true
- Both are false
= 2
~ Reduce each quantity to $M$, $L$ and $T$.
> Linear momentum: $mv \to [MLT^{-1}]$. Moment of force: $r\times F \to [ML^2T^{-2}]$. These differ, so I is false.
> Planck's constant: $h = E/\nu \to \dfrac{[ML^2T^{-2}]}{[T^{-1}]} = [ML^2T^{-1}]$.
> Angular momentum: $mvr \to [ML^2T^{-1}]$. These match, so II is true. Bohr's condition $mvr = \dfrac{nh}{2\pi}$ tells you the same thing.
! "Moment of force" is torque. Do not read it as "momentum".
@ p24-7|Ray optics
A prism has refracting angle $A$ and refractive index $\cot\dfrac{A}{2}$. Its angle of minimum deviation is:
- $\pi - 3A$
- $\pi - 2A$
- $A$
- $\dfrac{A}{2}$
= 2
~ At minimum deviation, $\mu = \dfrac{\sin\frac{A+\delta_m}{2}}{\sin\frac A2}$.
> Substitute: $\dfrac{\cos\frac A2}{\sin\frac A2} = \dfrac{\sin\frac{A+\delta_m}{2}}{\sin\frac A2}$.
> So $\sin\dfrac{A+\delta_m}{2} = \cos\dfrac A2 = \sin\left(\dfrac\pi2 - \dfrac A2\right)$.
> Compare the angles: $\dfrac{A+\delta_m}{2} = \dfrac\pi2 - \dfrac A2$, which gives $\delta_m = \pi - 2A$.
! Turning the cosine into the sine of the complementary angle is the whole trick. Do not put in numbers.
@ p24-8|Oscillations
A particle in SHM has amplitude $4$ m and speed $10$ m/s at its mean position. At what distance from the mean position is its speed $5$ m/s?
- $3$ m
- $2\sqrt3$ m
- $\dfrac32$ m
- $\dfrac12$ m
= 2
~ In SHM $v = \omega\sqrt{A^2-x^2}$, and $v_{\max} = \omega A$.
> Divide: $\dfrac{v}{v_{\max}} = \sqrt{1-\dfrac{x^2}{A^2}} = \dfrac{5}{10} = \dfrac12$.
> So $1-\dfrac{x^2}{A^2} = \dfrac14$, giving $x = \dfrac{\sqrt3}{2}A$.
> With $A=4$ m, $x = 2\sqrt3 \approx 3.46$ m.
! Half the speed does not mean half the amplitude. At $x = A/2$ the speed is still about 87% of its maximum.
@ p24-9|Moving charges and magnetism
A proton moves through a region at constant velocity. Which cases are possible?
(a) $E=0,\ B=0$  (b) $E=0,\ B\neq0$  (c) $E\neq0,\ B=0$  (d) $E\neq0,\ B\neq0$
- All four
- (a) only
- (a), (b) and (d)
- (a) and (b)
= 3
~ Constant velocity needs zero net Lorentz force: $q(\vec E + \vec v\times\vec B) = 0$.
> (a) No fields, no force. Possible.
> (b) With only $B$, the force vanishes if $\vec v$ is parallel or antiparallel to $\vec B$. Possible.
> (c) With only $E$, the force $q\vec E$ can never be zero, so the proton accelerates. Not possible.
> (d) The forces can cancel if $\vec E = -\vec v\times\vec B$, as in a velocity selector. Possible.
! Case (b) is the one people rule out. The question asks what is possible, not what always happens.
@ p24-10|Motion in a plane
A particle starts from the origin at $t=0$ with velocity $5\hat i$ m/s and constant acceleration $(3\hat i + 4\hat j)$ m/s². Its speed when its $x$-coordinate is $16$ m is:
- $13$ m/s
- $\sqrt{161}$ m/s
- $12$ m/s
- $\sqrt{185}$ m/s
= 4
~ The $x$ and $y$ motions are independent. Use $x$ to find the time, then get both velocity components at that time.
> $x = 5t + \tfrac12(3)t^2 = 16$, so $3t^2 + 10t - 32 = 0$.
> $t = \dfrac{-10+\sqrt{100+384}}{6} = \dfrac{-10+22}{6} = 2$ s.
> $v_x = 5 + 3(2) = 11$ m/s and $v_y = 0 + 4(2) = 8$ m/s.
> Speed $= \sqrt{11^2+8^2} = \sqrt{185}$ m/s.
! Using $v^2 = u^2+2as$ with only the $x$-motion gives $v_x$, not the full speed.
@ p24-11|Experimental skills
A spherometer is used to measure:
- the radius of curvature of a lens
- the length of a rod
- the density of a solid
- the viscosity of a liquid
= 1
~ A spherometer measures a very small height (the sagitta) of a curved surface above the plane of its three legs.
> If $h$ is the sagitta and $\ell$ is the distance between two legs, then $R = \dfrac{\ell^2}{6h} + \dfrac h2$.
> So it gives the radius of curvature of spherical surfaces such as lenses and mirrors.
! Remember the pairing: length by vernier or screw gauge, viscosity by Stokes' terminal velocity method, density by hydrostatic balance.
@ p24-12|Circular motion
A railway track of width $w$ follows a circular path of radius $R$ ($w \ll R$). By how much must the outer rail be raised so that a train at speed $v$ needs no friction?
- $\dfrac{v^2w}{Rg}$
- $\dfrac{v^2w}{2Rg}$
- $\dfrac{2v^2w}{Rg}$
- $\dfrac{Rg}{v^2w}$
= 1
~ With no friction, the horizontal part of the normal reaction alone provides the centripetal force.
> Let the banking angle be $\theta$. Horizontal: $N\sin\theta = \dfrac{mv^2}{R}$. Vertical: $N\cos\theta = mg$.
> Divide: $\tan\theta = \dfrac{v^2}{Rg}$.
> If the outer rail is raised by $h$, then for small angles $\tan\theta \approx \sin\theta = \dfrac hw$.
> So $h = \dfrac{v^2 w}{Rg}$.
! Check the units. The answer must be a length: $w$ times the dimensionless $v^2/Rg$. That alone removes the last option.
@ p24-13|Electromagnetic waves
The electric field of an electromagnetic wave is $E = 200\sin(1.5x - 4.5\times10^8 t)$ N/C. Its average energy density is $N\times10^{-8}$ J/m³. Take $\varepsilon_0 = 9\times10^{-12}$ SI units. Find $N$.
- 9
- 18
- 36
- 72
= 2
~ The average energy density of an EM wave, electric and magnetic parts together, is $u = \tfrac12\varepsilon_0E_0^2$.
> The electric and magnetic fields each contribute an average of $\tfrac14\varepsilon_0E_0^2$.
> $u = \tfrac12\times9\times10^{-12}\times(200)^2$.
> $= \tfrac12\times9\times10^{-12}\times4\times10^4 = 18\times10^{-8}$ J/m³, so $N=18$.
! Using $\varepsilon_0E_0^2$ gives 36. That is the peak value, not the average.
@ p24-14|Motion in a straight line
The displacement of a particle is $s = (2t^2+5)$ m. Find its velocity at $t=1$ s, in m/s.
= 4
~ Instantaneous velocity is the derivative of displacement.
> $v = \dfrac{ds}{dt} = 4t$.
> At $t=1$ s, $v = 4$ m/s.
! The constant 5 is only the starting position and disappears on differentiating. Dividing $s$ by $t$ gives average velocity from the origin, which is not what is asked.
@ p24-15|Mechanical properties of solids
A solid sphere is lowered to a depth of $200$ m in a lake. Its bulk modulus is $5\times10^{12}$ Pa. The fractional decrease in its volume is $N\times10^{-7}$. Take $g=10$ m/s² and water density $1000$ kg/m³. Find $N$.
= 4
~ Bulk modulus: $K = \dfrac{\Delta P}{|\Delta V|/V}$.
> The extra pressure at depth is $\Delta P = \rho gh = 1000\times10\times200 = 2\times10^6$ Pa.
> $\dfrac{|\Delta V|}{V} = \dfrac{2\times10^6}{5\times10^{12}} = 4\times10^{-7}$.
> So $N=4$.
! The sphere's radius and mass are not needed. Atmospheric pressure is also left out, because only the change in pressure matters.
@ p26-1|Motion in a plane
A projectile is launched at $60^\circ$ above the horizontal. Its speed is $20$ m/s at the moment its direction makes $45^\circ$ with the horizontal. Its initial speed is:
- $20\sqrt2$ m/s
- $40$ m/s
- $20\sqrt3$ m/s
- $40\sqrt2$ m/s
= 1
~ With no air resistance, the horizontal velocity never changes during flight.
> Initially the horizontal component is $u\cos60^\circ = \dfrac u2$.
> Later it is $20\cos45^\circ = \dfrac{20}{\sqrt2} = 10\sqrt2$.
> Equate: $\dfrac u2 = 10\sqrt2$, so $u = 20\sqrt2 \approx 28.3$ m/s.
! You do not need time or height. Whenever a projectile question gives two directions, compare horizontal components first.
@ p26-2|Ray optics
Light passes through an equilateral prism of refractive index $\sqrt2$ and emerges grazing the second face. The angle of refraction at the first face is about:
- $15^\circ$
- $40^\circ$
- $20^\circ$
- $30^\circ$
= 1
~ Grazing emergence means the ray hits the second face at exactly the critical angle. For a prism, $r_1 + r_2 = A$.
> Critical angle: $\sin r_2 = \dfrac1\mu = \dfrac1{\sqrt2}$, so $r_2 = 45^\circ$.
> An equilateral prism has $A = 60^\circ$.
> $r_1 = A - r_2 = 60^\circ - 45^\circ = 15^\circ$.
! The option $30^\circ$ is $r_1$ at minimum deviation, a different situation.
@ p26-3|Mechanical properties of fluids
Statement I: The pressure of a fluid is exerted only on the solid surfaces in contact with it.
Statement II: The excess potential energy of molecules at a liquid's surface gives rise to surface tension.
- Both are false
- I is true, II is false
- Both are true
- I is false, II is true
= 4
~ Pressure exists at every point of a fluid. Surface tension comes from molecules at the surface lacking neighbours above.
> Statement I is false. Any layer inside the fluid feels pressure from neighbouring layers, not just the container walls. That is why $P = P_0+\rho gh$ holds at interior points.
> Statement II is true. A surface molecule has fewer attracting neighbours, so its potential energy is higher than in the bulk. The liquid lowers its energy by shrinking its surface, which we observe as surface tension.
! Watch for the word "only" in statement questions. It is often what makes the statement false.
@ p26-4|Thermodynamics
In a reversible adiabatic change, the volume of an ideal gas becomes $8$ times and its temperature becomes $\dfrac14$ of the original. The gas could be:
- He
- $\mathrm{O_2}$
- $\mathrm{CO_2}$
- $\mathrm{NH_3}$
= 1
~ For an adiabatic process $TV^{\gamma-1}$ is constant. Find $\gamma$ and match it to the type of gas.
> $T_1V_1^{\gamma-1} = \dfrac{T_1}{4}(8V_1)^{\gamma-1}$, so $8^{\gamma-1} = 4$.
> In powers of 2: $3(\gamma-1) = 2$, so $\gamma = \dfrac53$.
> $\gamma = 5/3$ is a monatomic gas. Helium is the only one listed.
! Diatomic $\mathrm{O_2}$ has $\gamma = 7/5$. $\mathrm{CO_2}$ and $\mathrm{NH_3}$ have lower values still.
@ p26-5|Gravitation
The escape velocity from planet A is $10$ km/s. Planet B has $10\%$ of A's density and $10\%$ of A's radius. The escape velocity from B, in m/s, is:
- $1000\sqrt2$
- $1000$
- $200\sqrt5$
- $100\sqrt{10}$
= 4
~ Write escape velocity in terms of density, since that is what you are given: $v_e = \sqrt{\dfrac{2GM}{R}} = R\sqrt{\dfrac{8\pi G\rho}{3}}$.
> So $v_e \propto R\sqrt\rho$.
> $\dfrac{v_B}{v_A} = 0.1\times\sqrt{0.1} = \dfrac{1}{10\sqrt{10}}$.
> $v_B = \dfrac{10000}{10\sqrt{10}} = \dfrac{1000}{\sqrt{10}} = 100\sqrt{10} \approx 316$ m/s.
! Using $v\propto\sqrt{M/R}$ and forgetting that $M$ also depends on $R^3$ gives a wrong ratio.
@ p26-6|Units and dimensions
Match each quantity with its dimensions.
A. Spring constant, B. Thermal conductivity, C. Boltzmann constant, D. Inductive reactance.
I. $[ML^2T^{-2}K^{-1}]$, II. $[MT^{-2}]$, III. $[ML^2T^{-3}A^{-2}]$, IV. $[MLT^{-3}K^{-1}]$
- A-II, B-IV, C-I, D-III
- A-I, B-IV, C-II, D-III
- A-II, B-I, C-IV, D-III
- A-III, B-II, C-IV, D-I
= 1
~ Get each from one defining equation, and start with the easiest to eliminate options quickly.
> Spring constant $k = F/x$: $[MLT^{-2}]/[L] = [MT^{-2}]$, so A-II. Only two options survive.
> Boltzmann constant: $E \sim k_BT$, so $[ML^2T^{-2}K^{-1}]$, giving C-I. That already settles the answer.
> Check B: $\dfrac{dQ}{dt} = \kappa A\dfrac{dT}{dx}$ gives $\kappa = \dfrac{[ML^2T^{-3}][L]}{[L^2][K]} = [MLT^{-3}K^{-1}]$, so B-IV.
> Check D: reactance is in ohms, $V/I = \dfrac{[ML^2T^{-3}A^{-1}]}{[A]} = [ML^2T^{-3}A^{-2}]$, so D-III.
! In matching questions, work out only as many pairs as you need to isolate one option.
@ p26-7|Electrostatics
An electric field is $\vec E = Ax\,\hat i + By\,\hat j$ with $A = 10$ V/m² and $B = 5$ V/m². The potential at $(10, 20)$ m is $500$ V. The potential at the origin is:
- 1000 V
- 500 V
- 2000 V
- 0
= 3
~ $V_{\text{origin}} - V_{P} = \displaystyle\int_O^P\vec E\cdot d\vec r$. The potential falls as you move along the field.
> $\displaystyle\int_0^{10}10x\,dx = 5(10)^2 = 500$ V.
> $\displaystyle\int_0^{20}5y\,dy = \tfrac52(20)^2 = 1000$ V.
> $V_O - 500 = 1500$, so $V_O = 2000$ V.
! A sign slip gives $500-1500 = -1000$ V. Sanity check: the field points away from the origin, so the origin must be at the higher potential.
@ p26-8|Electrostatics
A pendulum bob of mass $m$ and charge $q$ hangs in a uniform horizontal electric field $E$. The tension in the string at equilibrium is:
- $\sqrt{m^2g^2 - q^2E^2}$
- $\sqrt{m^2g^2 + q^2E^2}$
- $mg + qE$
- $mg - qE$
= 2
~ At equilibrium the tension balances the resultant of weight and electric force, which are perpendicular.
> Vertical: $T\cos\theta = mg$. Horizontal: $T\sin\theta = qE$.
> Square and add: $T^2 = m^2g^2 + q^2E^2$.
> $T = \sqrt{m^2g^2+q^2E^2}$, and the string settles at $\tan\theta = \dfrac{qE}{mg}$.
! $mg \pm qE$ applies only when the field is vertical.
@ p26-9|Rotational motion
A solid sphere of mass $5$ kg and radius $10$ cm touches another solid sphere of mass $10$ kg and radius $20$ cm. Find the moment of inertia of the pair about their common tangent at the point of contact, in kg m².
- 0.18
- 0.63
- 0.72
- 0.36
= 2
~ A tangent is at distance $R$ from the centre, so by the parallel-axis theorem $I = \tfrac25MR^2 + MR^2 = \tfrac75MR^2$.
> First sphere: $\tfrac75\times5\times(0.1)^2 = \tfrac75\times0.05 = 0.07$.
> Second sphere: $\tfrac75\times10\times(0.2)^2 = \tfrac75\times0.4 = 0.56$.
> Total $= 0.07+0.56 = 0.63$ kg m².
! Using $\tfrac25MR^2$ alone gives $0.18$, which is offered as an option.
@ p26-10|Atoms and nuclei
A particle of mass $15.348$ amu is broken into four helium nuclei of mass $4.002$ amu each by absorbing a photon. Taking $1$ amu $= 1.66\times10^{-27}$ kg, $h = 6.6\times10^{-34}$ J s and $c = 3\times10^8$ m/s, the minimum photon frequency in kHz is:
- $9\times10^{19}$
- $9\times10^{20}$
- $14.94\times10^{20}$
- $14.94\times10^{19}$
= 4
~ The products are heavier than the original, so the photon must supply the missing mass-energy: $h\nu = \Delta m\,c^2$.
> $\Delta m = 4(4.002) - 15.348 = 16.008 - 15.348 = 0.66$ amu.
> $\Delta m\,c^2 = 0.66\times1.66\times10^{-27}\times9\times10^{16} = 9.86\times10^{-11}$ J.
> $\nu = \dfrac{9.86\times10^{-11}}{6.6\times10^{-34}} = 1.494\times10^{23}$ Hz.
> In kHz, divide by $10^3$: $1.494\times10^{20} = 14.94\times10^{19}$ kHz.
! The question asks for kHz. Notice too that $0.66/6.6$ cancels neatly, which tells you not to multiply everything out.
@ p26-11|Rotational motion
Two discs are made of the same material. Their radii are in the ratio $\dfrac{R_1}{R_2} = 2$ and their moments of inertia about their central axes are equal. Their thicknesses satisfy $\dfrac{T_1}{T_2} = \dfrac1\alpha$. Find $\alpha$.
= 16
~ Mass is not given, so write it using density: $M = \rho\pi R^2T$.
> $I = \tfrac12MR^2 = \tfrac12\rho\pi R^4T$.
> Equal $I$ and equal $\rho$ give $R_1^4T_1 = R_2^4T_2$.
> $\dfrac{T_1}{T_2} = \left(\dfrac{R_2}{R_1}\right)^4 = \dfrac1{16}$, so $\alpha = 16$.
! Treating the masses as equal gives 4. Same material means same density, not same mass.
@ p26-12|Ray optics
Parallel light in air ($n=1$) strikes a convex spherical glass surface ($n=1.5$) of radius of curvature $50$ cm. Find the distance, in cm, of the point of convergence from the centre of curvature.
= 100
~ Single refracting surface: $\dfrac{n_2}{v} - \dfrac{n_1}{u} = \dfrac{n_2-n_1}{R}$.
> Parallel light means $u = -\infty$, so $\dfrac{1.5}{v} = \dfrac{0.5}{50}$.
> $v = 150$ cm from the pole, inside the glass.
> The centre of curvature is $50$ cm from the pole on the same side, so the distance is $150-50 = 100$ cm.
! Answering 150 is the trap. That is measured from the pole, and the question asks from the centre of curvature.
@ p26-13|Electromagnetic waves
In a non-magnetic medium a plane wave has $E_y = 20\sin(3\times10^6x - 4.5\times10^{14}t)$ V/m. Find the dielectric constant of the medium.
= 4
~ Wave speed is $v = \dfrac{\omega}{k}$, and for a non-magnetic medium $n = \sqrt{\varepsilon_r}$.
> $v = \dfrac{4.5\times10^{14}}{3\times10^6} = 1.5\times10^8$ m/s.
> $n = \dfrac cv = \dfrac{3\times10^8}{1.5\times10^8} = 2$.
> $\varepsilon_r = n^2 = 4$.
! The dielectric constant is $n^2$, not $n$. "Non-magnetic" tells you $\mu_r = 1$.
@ c25-1|Coordination compounds
What are the oxidation state of the metal and the shape of $[\mathrm{NiCl_4}]^{2-}$?
- $+2$, tetrahedral
- $+2$, square planar
- $+4$, tetrahedral
- $+4$, square planar
= 1
~ Balance the charge to get the oxidation state, then use ligand strength to get the shape.
> Charge: $x + 4(-1) = -2$, so $x=+2$.
> $\mathrm{Ni^{2+}}$ is $3d^8$. $\mathrm{Cl^-}$ is a weak-field ligand and cannot pair the two unpaired electrons.
> With no empty $3d$ orbital, nickel uses $4s$ and $4p$: $sp^3$ hybridisation, tetrahedral, paramagnetic with 2 unpaired electrons.
! $[\mathrm{Ni(CN)_4}]^{2-}$ is square planar because $\mathrm{CN^-}$ is strong-field. The two are often set against each other.
@ c25-2|Periodic properties
The correct decreasing order of electronegativity is:
- F > Cl > I > Br
- Cl > F > Br > I
- F > Cl > Br > I
- Br > F > I > Cl
= 3
~ Down a group, atomic size and shielding increase, so the nucleus attracts bonding electrons less strongly.
> Pauling values: F $4.0$, Cl $3.2$, Br $3.0$, I $2.7$.
> The order is therefore F > Cl > Br > I, with no exception in this group.
! The exception you may be thinking of is electron gain enthalpy, where Cl is more negative than F because fluorine is so small.
@ c25-3|Periodic properties
Which of these ions is the largest: $\mathrm{Al^{3+}}$, $\mathrm{Mg^{2+}}$, $\mathrm{F^-}$ or $\mathrm{Na^+}$?
- $\mathrm{Al^{3+}}$
- $\mathrm{Mg^{2+}}$
- $\mathrm{F^-}$
- $\mathrm{Na^+}$
= 3
~ All four are isoelectronic with 10 electrons. For isoelectronic species, fewer protons means a larger ion.
> Nuclear charges: F $9$, Na $11$, Mg $12$, Al $13$.
> The same 10 electrons are held least tightly by fluorine's 9 protons.
> Size order: $\mathrm{F^- > Na^+ > Mg^{2+} > Al^{3+}}$.
! Do not use the periodic trend for neutral atoms here. Count the electrons first.
@ c25-4|Equilibrium
For $\mathrm{CO_2(g) + C(s) \rightleftharpoons 2CO(g)}$, the vessel initially holds $\mathrm{CO_2}$ at $0.6$ atm with excess carbon. At equilibrium the total pressure is $0.8$ atm. Find $K_p$ in atm.
- 0.4
- 0.2
- 0.6
- 0.8
= 1
~ Solids do not appear in $K_p$. Use the total pressure to find how far the reaction went.
> Let $x$ atm of $\mathrm{CO_2}$ react. Then $p_{\mathrm{CO_2}} = 0.6-x$ and $p_{\mathrm{CO}} = 2x$.
> Total: $0.6 - x + 2x = 0.8$, so $x = 0.2$.
> $p_{\mathrm{CO_2}} = 0.4$ atm and $p_{\mathrm{CO}} = 0.4$ atm.
> $K_p = \dfrac{p_{\mathrm{CO}}^2}{p_{\mathrm{CO_2}}} = \dfrac{(0.4)^2}{0.4} = 0.4$ atm.
! Forgetting the stoichiometric 2 in $p_{\mathrm{CO}} = 2x$ makes the total pressure constant, which would contradict the data.
@ c25-5|Biomolecules
Which of these acids is vitamin C?
- Adipic acid
- Ascorbic acid
- Saccharic acid
- Aspartic acid
= 2
~ A recall question. Vitamin C is ascorbic acid, and the name comes from "anti-scurvy".
> Ascorbic acid is water-soluble, acts as an antioxidant, and its deficiency causes scurvy.
> The others: adipic acid is the monomer used for nylon-6,6. Saccharic acid is glucose oxidised at both ends by nitric acid. Aspartic acid is an acidic amino acid.
! Vitamin C is acidic without having a $-\mathrm{COOH}$ group. Its acidity comes from an enediol system.
@ c25-6|Atomic structure
The de Broglie wavelength of the electron in the third excited state of $\mathrm{He^+}$ is about:
- $6.64$ Å
- $1.66$ Å
- $3.32$ Å
- $13.28$ Å
= 1
~ In a Bohr orbit a whole number of waves fits the circumference: $2\pi r_n = n\lambda$.
> The third excited state is $n=4$, and $Z=2$.
> $r_4 = 0.529\times\dfrac{16}{2} = 4.23$ Å.
> $\lambda = \dfrac{2\pi r}{n} = \dfrac{2\times3.14\times4.23}{4} \approx 6.64$ Å.
> Shortcut: $\lambda = 2\pi a_0\dfrac nZ = 3.32\times\dfrac42 = 6.64$ Å.
! $3.32$ Å is the value for hydrogen's ground state, and $13.28$ Å is what you get if you forget $Z$.
@ c25-7|d- and f-block elements
Which of these ions have the $4f^7$ configuration? (a) $\mathrm{Eu^{3+}}$ (b) $\mathrm{Eu^{2+}}$ (c) $\mathrm{Gd^{3+}}$ (d) $\mathrm{Tb^{3+}}$ (e) $\mathrm{Sm^{2+}}$
- (a) and (b)
- (b) and (c)
- (b) and (d)
- (c) and (e)
= 2
~ Lanthanoids lose their $6s$ electrons first, then $5d$, then $4f$. Count what is left.
> Eu ($Z=63$) is $[\mathrm{Xe}]4f^76s^2$. So $\mathrm{Eu^{2+}}$ is $4f^7$ and $\mathrm{Eu^{3+}}$ is $4f^6$.
> Gd ($Z=64$) is $[\mathrm{Xe}]4f^75d^16s^2$. So $\mathrm{Gd^{3+}}$ is $4f^7$.
> Tb ($Z=65$) is $4f^96s^2$, so $\mathrm{Tb^{3+}}$ is $4f^8$. Sm ($Z=62$) is $4f^66s^2$, so $\mathrm{Sm^{2+}}$ is $4f^6$.
> Only (b) and (c) are $4f^7$.
! Quick count for a $+3$ lanthanoid ion: the number of $f$ electrons is $Z-57$.
@ c25-8|Equilibrium
Solid $\mathrm{NH_4COONH_2}$ decomposes: $\mathrm{NH_4COONH_2(s) \rightleftharpoons 2NH_3(g) + CO_2(g)}$. At equilibrium the partial pressure of $\mathrm{CO_2}$ is $0.4$ atm and the total pressure is $1$ atm. Find $K_p$ in atm³.
- 0.027
- 0.064
- 0.144
- 0.216
= 3
~ Only the gases count: $K_p = p_{\mathrm{NH_3}}^2\cdot p_{\mathrm{CO_2}}$.
> $p_{\mathrm{NH_3}} = 1 - 0.4 = 0.6$ atm.
> $K_p = (0.6)^2(0.4) = 0.36\times0.4 = 0.144$ atm³.
! The pressures are not in the ratio $2:1$, so the vessel did not start with the solid alone. Use the given values and do not assume $p_{\mathrm{NH_3}} = 2p_{\mathrm{CO_2}}$.
@ c25-9|Mole concept
$\mathrm{CO_2}$ is passed through $0.1$ M $\mathrm{Ca(OH)_2}$ until exactly half of the $\mathrm{Ca(OH)_2}$ has reacted. The excess needs $40$ mL of $0.1$ M HCl for neutralisation. The initial volume of the $\mathrm{Ca(OH)_2}$ solution was:
- 40 mL
- 20 mL
- 80 mL
- 50 mL
= 1
~ Work back from the HCl to the leftover base, then double it.
> HCl used: $40\times0.1 = 4$ mmol.
> $\mathrm{Ca(OH)_2 + 2HCl \to CaCl_2 + 2H_2O}$, so leftover $\mathrm{Ca(OH)_2} = \dfrac42 = 2$ mmol.
> This is the unreacted half, so the initial amount was $4$ mmol.
> Volume $= \dfrac{4\text{ mmol}}{0.1\text{ M}} = 40$ mL.
! $\mathrm{Ca(OH)_2}$ gives two $\mathrm{OH^-}$. Using a 1:1 ratio with HCl doubles the answer to 80 mL.
@ c25-10|Organic analysis
In a Carius estimation, $180$ mg of an organic compound gave $143.5$ mg of AgCl. Find the percentage of chlorine in the compound, to the nearest integer. (Atomic masses: Ag $108$, Cl $35.5$)
= 20
~ Every chlorine atom in the compound ends up in one AgCl.
> Molar mass of AgCl $= 108+35.5 = 143.5$, so $143.5$ mg is exactly $1$ mmol.
> Chlorine present $= 1$ mmol $= 35.5$ mg.
> $\%\,\mathrm{Cl} = \dfrac{35.5}{180}\times100 = 19.7 \approx 20$.
! The answer is asked to the nearest integer. Typing 19.7 would be marked wrong.
@ c25-11|Electrochemistry
A current of $2$ A flows through molten $\mathrm{AlCl_3}$ for $30$ minutes. Find the mass of aluminium deposited, in mg, to the nearest integer. (Al $=27$, $F = 96500$ C/mol)
= 336
~ Faraday's first law: moles of electrons $= \dfrac{It}{F}$, and $\mathrm{Al^{3+}}$ needs 3 electrons.
> Charge: $Q = 2\times30\times60 = 3600$ C.
> $m = \dfrac{Q}{F}\times\dfrac{27}{3} = \dfrac{3600}{96500}\times9$.
> $= 0.3358$ g $\approx 336$ mg.
! Two slips to avoid: leaving time in minutes, and forgetting to divide by 3.
@ c24-1|p-block elements
Which halogen does not show variable oxidation states?
- Cl
- F
- Br
- I
= 2
~ Positive or higher states need either a more electronegative partner or empty $d$ orbitals.
> Fluorine is the most electronegative element, so in compounds it is always $-1$.
> It also has no $2d$ orbitals, so it cannot expand its octet.
> Cl, Br and I have accessible $d$ orbitals and show $-1, +1, +3, +5$ and $+7$.
! In $\mathrm{OF_2}$ fluorine is still $-1$. It is oxygen that becomes $+2$.
@ c24-2|Chemical bonding
Which molecule is polar?
- $\mathrm{CH_2{=}CH_2}$
- $\mathrm{CHCl_3}$
- $\mathrm{CCl_4}$
- $\mathrm{CH_4}$
= 2
~ A molecule is polar if its bond dipoles do not cancel. Look for broken symmetry.
> $\mathrm{CCl_4}$ and $\mathrm{CH_4}$ are regular tetrahedra, so their dipoles cancel. Ethene is planar and symmetric, so it cancels too.
> In $\mathrm{CHCl_3}$, three corners are Cl and one is H. The dipoles do not cancel and $\mu \approx 1.0$ D.
! Polar bonds do not guarantee a polar molecule. $\mathrm{CCl_4}$ has four polar bonds and zero dipole moment.
@ c24-3|Redox reactions
In which of these is the central atom in the $+4$ oxidation state?
- $\mathrm{SO_3}$
- $\mathrm{H_2SO_3}$
- $\mathrm{H_2S_2O_7}$
- $\mathrm{BaSO_4}$
= 2
~ Assign O as $-2$, H as $+1$ and Ba as $+2$, then solve for S.
> $\mathrm{SO_3}$: $x - 6 = 0$, so $+6$.
> $\mathrm{H_2SO_3}$: $2 + x - 6 = 0$, so $+4$. This is the answer.
> $\mathrm{H_2S_2O_7}$: $2 + 2x - 14 = 0$, so $+6$. $\mathrm{BaSO_4}$: $2+x-8=0$, so $+6$.
! Names help: sulphurous acid is $+4$ and sulphuric acid is $+6$.
@ c24-4|Atomic structure
The radius of the third stationary orbit of a hydrogen-like atom is $r$. The radius of its fourth orbit is:
- $\dfrac{16}{9}r$
- $\dfrac{6}{16}r$
- $\dfrac43r$
- $\dfrac34r$
= 1
~ For a fixed $Z$, $r_n \propto n^2$.
> $\dfrac{r_4}{r_3} = \dfrac{4^2}{3^2} = \dfrac{16}{9}$.
> So $r_4 = \dfrac{16}{9}r$.
! $\dfrac43$ would be right for quantities proportional to $n$, such as the de Broglie wavelength.
@ c24-5|d- and f-block elements
The electronic configuration of neodymium ($Z=60$) is:
- $[\mathrm{Xe}]4f^46s^2$
- $[\mathrm{Xe}]5f^47s^2$
- $[\mathrm{Xe}]4f^66s^2$
- $[\mathrm{Xe}]4f^15d^16s^2$
= 1
~ Xenon accounts for 54 electrons, so 6 are left to place.
> Two go into $6s$, leaving four for $4f$: $[\mathrm{Xe}]4f^46s^2$.
> Lanthanoids fill $4f$, not $5f$. Only La, Ce, Gd and Lu have a $5d$ electron in the ground state.
> $54+4+2 = 60$, which confirms it.
! Count electrons first. $4f^66s^2$ adds up to 62, which is samarium.
@ c24-6|Alcohols, phenols and ethers
Ethanol is treated with Lucas reagent. Turbidity appears:
- immediately
- after 5–7 minutes
- only on heating
- after 10–12 minutes
= 3
~ Lucas reagent (conc. HCl with anhydrous $\mathrm{ZnCl_2}$) reacts through a carbocation, so the rate follows $3^\circ > 2^\circ > 1^\circ$.
> Tertiary alcohols turn cloudy at once, and secondary alcohols in about 5 minutes.
> Ethanol is primary. A primary carbocation is too unstable, so nothing happens at room temperature and turbidity appears only on heating.
> The cloudiness itself is the insoluble alkyl chloride separating out.
! Benzyl and allyl alcohols are primary but react fast, because their carbocations are stabilised by resonance.
@ c24-7|Biomolecules
In a nucleotide, the base is linked to the sugar by:
- a peptide linkage
- a glycosidic linkage (C–O–C)
- an N-glycosidic linkage
- an amide linkage
= 3
~ The base attaches through one of its ring nitrogens to carbon $1'$ of the pentose sugar.
> The bond is C1$'$–N, so it is called an N-glycosidic linkage. In pyrimidines it is through N1 and in purines through N9.
> Peptide or amide linkages join amino acids. An O-glycosidic linkage joins two sugars.
> The phosphate joins at C5$'$ by an ester bond, and phosphodiester bonds link one nucleotide to the next.
! Base plus sugar is a nucleoside. Adding phosphate makes it a nucleotide.
@ c24-8|Coordination compounds
Which complex has the greatest spin angular momentum?
- $[\mathrm{FeF_6}]^{3-}$
- $[\mathrm{Fe(CN)_6}]^{3-}$
- $[\mathrm{Fe(H_2O)_6}]^{2+}$
- $[\mathrm{V(H_2O)_6}]^{2+}$
= 1
~ Spin angular momentum grows with the number of unpaired electrons, so count them.
> $[\mathrm{FeF_6}]^{3-}$: $\mathrm{Fe^{3+}}$ is $d^5$ with weak-field $\mathrm{F^-}$, so high spin with 5 unpaired.
> $[\mathrm{Fe(CN)_6}]^{3-}$: $d^5$ with strong-field $\mathrm{CN^-}$, so low spin with 1 unpaired.
> $[\mathrm{Fe(H_2O)_6}]^{2+}$: $d^6$ high spin with 4 unpaired. $[\mathrm{V(H_2O)_6}]^{2+}$: $d^3$ with 3 unpaired.
> Five is the most, with $\mu = \sqrt{5\times7} = 5.92$ BM.
! The same metal ion can be high or low spin. Check the ligand before counting.
@ c24-9|States of matter
At what temperature is the average kinetic energy of a monatomic gas molecule $0.414$ eV? ($k_B = 1.38\times10^{-23}$ J/K)
- about $3200$ K
- about $320$ K
- about $2500$ K
- about $2900$ K
= 1
~ Average translational kinetic energy per molecule is $\tfrac32k_BT$.
> Convert: $0.414\times1.6\times10^{-19} = 6.62\times10^{-20}$ J.
> $T = \dfrac{2E}{3k_B} = \dfrac{2\times6.62\times10^{-20}}{3\times1.38\times10^{-23}} = 3200$ K.
! Useful check: at $300$ K, $k_BT \approx 0.026$ eV and $\tfrac32k_BT \approx 0.039$ eV. The given energy is roughly ten times that.
@ c24-10|Solutions
A solution shows negative deviation from Raoult's law. Compared with an ideal solution:
- its vapour pressure is lower and its boiling point is higher
- its vapour pressure is higher and its boiling point is lower
- both are lower
- both are higher
= 1
~ Negative deviation means A–B attractions are stronger than A–A and B–B attractions.
> Molecules find it harder to escape, so the vapour pressure is lower than Raoult's law predicts.
> A liquid boils when its vapour pressure reaches the outside pressure, so a higher temperature is needed.
> Examples are chloroform with acetone, and water with nitric acid. Such mixtures can form maximum-boiling azeotropes.
! Vapour pressure and boiling point always move in opposite directions, so the last two options can never be right.
@ c24-11|Haloalkanes and haloarenes
An optically active alkyl halide undergoes $S_N1$ substitution at its chiral carbon. The usual stereochemical result is:
- complete inversion
- complete retention
- almost complete racemisation
- exactly 100% racemisation
= 3
~ The slow step forms a planar carbocation, which can be attacked from either face.
> If both faces were equally open, the product would be a perfect 50:50 mixture.
> In practice the leaving group lingers on one side as an ion pair and partly blocks it. Attack from the other side is slightly favoured.
> So you get mostly racemisation with a small excess of the inverted product.
! Complete inversion is the signature of $S_N2$, which has no carbocation at all.
@ c24-12|p-block elements
Assertion: Boron is a very hard solid.
Reason: Boron has an unusually high melting point.
- Both are true and the reason explains the assertion
- Both are true but the reason does not explain the assertion
- The assertion is true and the reason is false
- The assertion is false and the reason is true
= 2
~ Test the pair by asking "is A true because of R?"
> Boron is extremely hard, so the assertion is true. It melts at about 2450 K, so the reason is true.
> Both facts come from the same cause, the strong three-dimensional covalent network of $\mathrm{B_{12}}$ units.
> A high melting point does not cause hardness. They are two effects of one cause, so the reason is not the explanation.
! Two true statements about the same substance are not automatically cause and effect.
@ c24-13|Coordination compounds
$\mathrm{PbCrO_4}$ dissolves in excess NaOH to form a lead complex. That complex is:
- dianionic with coordination number 6
- dianionic with coordination number 4
- neutral with coordination number 4
- trianionic with coordination number 6
= 2
~ Lead(II) is amphoteric and forms a hydroxo complex in excess alkali.
> $\mathrm{PbCrO_4 + 4NaOH \to Na_2[Pb(OH)_4] + Na_2CrO_4}$.
> In $[\mathrm{Pb(OH)_4}]^{2-}$ the charge is $+2 - 4 = -2$, so it is dianionic.
> Four $\mathrm{OH^-}$ ligands give coordination number 4.
! The yellow chromate ion is a separate spectator product and not part of the complex.
@ c24-14|d- and f-block elements
Which configuration belongs to the metal with the strongest metallic bonding?
- $[\mathrm{Ar}]3d^74s^2$
- $[\mathrm{Ar}]3d^54s^1$
- $[\mathrm{Ar}]3d^64s^2$
- $[\mathrm{Ar}]3d^34s^2$
= 2
~ Metallic bonding strengthens with the number of unpaired electrons available for delocalisation.
> $3d^74s^2$ (Co): 3 unpaired. $3d^54s^1$ (Cr): 6 unpaired.
> $3d^64s^2$ (Fe): 4 unpaired. $3d^34s^2$ (V): 3 unpaired.
> Chromium has the most, which fits its high melting point and hardness.
! A half-filled subshell makes the single atom stable, but here it is the count of unpaired electrons that decides bond strength.
@ c24-15|Chemical bonding
Find the sum of the bond orders of CO and $\mathrm{NO^+}$.
= 6
~ Both have 14 electrons, so they are isoelectronic with $\mathrm{N_2}$.
> CO: $6+8 = 14$ electrons. $\mathrm{NO^+}$: $7+8-1 = 14$ electrons.
> For 14 electrons, bond order $= \dfrac{10-4}{2} = 3$.
> Sum $= 3+3 = 6$.
! Handy rule: 14 electrons gives bond order 3, and each electron added or removed lowers it by 0.5.
@ c24-16|Mole concept
What mass of methane, in grams, must burn completely to form $22$ g of $\mathrm{CO_2}$?
= 8
~ Carbon is conserved: one $\mathrm{CH_4}$ gives one $\mathrm{CO_2}$.
> $\mathrm{CH_4 + 2O_2 \to CO_2 + 2H_2O}$.
> Moles of $\mathrm{CO_2} = \dfrac{22}{44} = 0.5$.
> Mass of $\mathrm{CH_4} = 0.5\times16 = 8$ g.
! Oxygen is assumed to be in excess. If its amount were given, you would check for the limiting reagent first.
@ c24-17|Hydrocarbons
How many stereoisomers are possible for the product formed when 3-methylhex-2-ene reacts with HBr in the presence of a peroxide?
= 4
~ HBr with peroxide adds by a free-radical route, so Br goes to the less substituted carbon (anti-Markovnikov).
> The alkene is $\mathrm{CH_3CH{=}C(CH_3)CH_2CH_2CH_3}$. Br attaches to C2, leaving the more stable tertiary radical at C3.
> The product is $\mathrm{CH_3CHBr{-}CH(CH_3)CH_2CH_2CH_3}$, 2-bromo-3-methylhexane.
> C2 has H, Br, $\mathrm{CH_3}$ and the rest of the chain: chiral. C3 has H, $\mathrm{CH_3}$, propyl and CHBrCH₃: chiral.
> Two different chiral centres give $2^2 = 4$ stereoisomers.
! Without peroxide, Br would go to C3. That product has only one chiral centre and 2 stereoisomers.
@ c24-18|Aromatic compounds
How many of these groups are meta-directing on a benzene ring? $-\mathrm{CN}$, $-\mathrm{NO_2}$, $-\mathrm{COOH}$, $-\mathrm{CH_3}$, $-\mathrm{SO_3H}$, $-\mathrm{NH_3^+}$, $-\mathrm{F}$
= 5
~ Groups that pull electrons and have no lone pair on the attached atom to donate are meta-directing.
> $-\mathrm{CN}$, $-\mathrm{NO_2}$, $-\mathrm{COOH}$ and $-\mathrm{SO_3H}$ withdraw by resonance and induction: meta.
> $-\mathrm{NH_3^+}$ has lost its lone pair and withdraws strongly by induction: meta.
> $-\mathrm{CH_3}$ is ortho/para-directing by hyperconjugation. $-\mathrm{F}$ is deactivating but ortho/para-directing through its lone pairs.
> Count: 5.
! $-\mathrm{NH_2}$ is strongly ortho/para-directing, but in acid it becomes $-\mathrm{NH_3^+}$ and flips to meta.
@ c24-19|Chemical kinetics
A reaction has initial rate $7.5\times10^{-4}$ M/s when the reactant is $0.005$ M, and $3\times10^{-3}$ M/s when it is $0.02$ M. Find the order of the reaction.
= 1
~ For $\text{rate} = k[A]^n$, divide two experiments so that $k$ cancels.
> $\dfrac{3\times10^{-3}}{7.5\times10^{-4}} = 4$.
> $\dfrac{0.02}{0.005} = 4$.
> $4 = 4^n$, so $n=1$.
! Write both rates with the same power of ten before dividing: $30\times10^{-4}$ over $7.5\times10^{-4}$.
@ c24-20|Atomic structure
How many electrons in an atom can have $n=4$ and $m_s = +\tfrac12$?
= 16
~ Each orbital holds at most one electron with $m_s=+\tfrac12$, so the answer equals the number of orbitals in the shell.
> The number of orbitals in shell $n$ is $n^2 = 16$: one $4s$, three $4p$, five $4d$ and seven $4f$.
> Each has one spin-up electron, giving 16.
! $2n^2 = 32$ is the total for both spins.
@ m25-1|Three-dimensional geometry
The shortest distance between the lines $\dfrac{x-1}{2} = \dfrac{y-2}{3} = \dfrac{z-1}{4}$ and $\dfrac{x+2}{7} = \dfrac{y-2}{8} = \dfrac{z+1}{2}$ is:
- $\dfrac{88}{\sqrt{1277}}$
- $\dfrac{78}{\sqrt{1277}}$
- $\dfrac{66}{\sqrt{1277}}$
- $\dfrac{55}{\sqrt{1277}}$
= 1
~ For skew lines, $d = \dfrac{|(\vec a_2-\vec a_1)\cdot(\vec b_1\times\vec b_2)|}{|\vec b_1\times\vec b_2|}$.
> Points: $\vec a_1 = (1,2,1)$ and $\vec a_2 = (-2,2,-1)$, so $\vec a_2-\vec a_1 = (-3,0,-2)$.
> Directions: $\vec b_1 = (2,3,4)$ and $\vec b_2 = (7,8,2)$.
> $\vec b_1\times\vec b_2 = (3\cdot2-4\cdot8,\ 4\cdot7-2\cdot2,\ 2\cdot8-3\cdot7) = (-26,\,24,\,-5)$.
> Magnitude: $\sqrt{676+576+25} = \sqrt{1277}$. Dot product: $(-3)(-26)+0+(-2)(-5) = 88$.
> $d = \dfrac{88}{\sqrt{1277}}$.
! $x+2$ means the point has $x=-2$. Sign errors when reading points off the symmetric form are the main risk.
@ m25-2|Probability
A bag has $6$ white and $4$ black balls. Two are drawn at random without replacement. The probability that both are white is:
- $\dfrac12$
- $\dfrac13$
- $\dfrac23$
- $\dfrac14$
= 2
~ Count favourable selections over all selections, or multiply step by step.
> Selections: $\dfrac{^6C_2}{^{10}C_2} = \dfrac{15}{45} = \dfrac13$.
> Check by steps: $\dfrac{6}{10}\times\dfrac59 = \dfrac{30}{90} = \dfrac13$.
! With replacement it would be $\left(\tfrac{6}{10}\right)^2 = 0.36$. "Two are drawn" together means no replacement.
@ m25-3|Sets and relations
The number of non-empty equivalence relations on the set $\{1,2,3\}$ is:
- 4
- 5
- 6
- 8
= 2
~ Every equivalence relation corresponds to exactly one way of splitting the set into groups (a partition).
> One group: $\{1,2,3\}$. That is $1$ way.
> Two groups: a pair and a single. Choose the single in $3$ ways.
> Three groups: $\{1\},\{2\},\{3\}$. That is $1$ way.
> Total $= 1+3+1 = 5$, the third Bell number.
! Listing ordered pairs by hand is slow and easy to miscount. Think in partitions. For a 4-element set the count is 15.
@ m25-4|Differential equations
Let $x=x(y)$ solve $y^2\,dx + \left(x - \dfrac1y\right)dy = 0$ with $x(1)=1$. Then $x\!\left(\dfrac12\right)$ equals:
- $2-e$
- $3-e$
- $5-e$
- $7-e$
= 2
~ It is not linear in $y$, but it is linear in $x$. Treat $x$ as the function of $y$.
> Divide by $y^2\,dy$: $\dfrac{dx}{dy} + \dfrac{x}{y^2} = \dfrac1{y^3}$.
> Integrating factor: $e^{\int dy/y^2} = e^{-1/y}$.
> So $x\,e^{-1/y} = \displaystyle\int\frac{e^{-1/y}}{y^3}\,dy$. Put $u = \dfrac1y$: the integral becomes $-\displaystyle\int ue^{-u}du = (u+1)e^{-u}+C$.
> Hence $x = 1+\dfrac1y + Ce^{1/y}$.
> $x(1)=1$ gives $2 + Ce = 1$, so $C=-\dfrac1e$.
> $x\!\left(\tfrac12\right) = 1+2-\dfrac{e^2}{e} = 3-e$.
! If $x$ and $y$ are not obviously separable, check linearity in both variables before trying anything else.
@ m25-5|Binomial theorem
The coefficient of $x^{2012}$ in $(1-x)^{2008}(1+x+x^2)^{2007}$ is:
- 0
- 1
- 2
- 3
= 1
~ Use $(1-x)(1+x+x^2) = 1-x^3$ to collapse the product.
> $(1-x)^{2008}(1+x+x^2)^{2007} = (1-x)\,(1-x^3)^{2007}$.
> $(1-x^3)^{2007}$ contains only powers $x^{3k}$.
> Multiplying by $(1-x)$ gives powers of the form $3k$ and $3k+1$ only.
> $2012 = 3\times670+2$, which is of the form $3k+2$. No such term exists, so the coefficient is $0$.
! No binomial coefficient needs calculating. With huge exponents, look for an identity first.
@ m25-6|Sets and relations
Let $B$ be the set of fractions $\dfrac mn$ with $m<n$, $m,n\in\{1,2,\dots,10\}$ and $\gcd(m,n)=1$. The number of elements of $B$ is:
- 30
- 31
- 28
- 29
= 2
~ For each denominator $n$, the number of valid $m$ is Euler's function $\phi(n)$.
> $\phi(2)=1,\ \phi(3)=2,\ \phi(4)=2,\ \phi(5)=4,\ \phi(6)=2$.
> $\phi(7)=6,\ \phi(8)=4,\ \phi(9)=6,\ \phi(10)=4$.
> Sum: $1+2+2+4+2+6+4+6+4 = 31$.
> Since every fraction is in lowest terms, no two are equal.
! $n=1$ gives nothing, because $m<1$ is impossible.
@ m25-7|Permutations and combinations
Five different letters of the English alphabet are arranged in a row so that the middle letter is M. The number of arrangements is:
- $^{26}C_5\cdot5!$
- $^{25}C_4\cdot4!$
- $^{26}C_4\cdot4!$
- $^{25}C_5\cdot5!$
= 2
~ Fix the restricted position first, then fill the rest.
> M takes the third place in $1$ way.
> The other four places need 4 different letters from the remaining 25: $^{25}C_4$ ways to choose.
> Those four can be arranged in $4!$ ways. Total $= {}^{25}C_4\cdot4!$.
! A related version asks for the letters in alphabetical order. Then you choose 2 from the 12 letters before M and 2 from the 13 after: $^{12}C_2\cdot{}^{13}C_2 = 5148$.
@ m25-8|Probability
A fair coin is tossed three times. Let $X$ be the number of times a tail follows a head. If $\mu$ and $\sigma^2$ are the mean and variance of $X$, then $64(\mu+\sigma^2)$ equals:
- 48
- 64
- 132
- 128
= 1
~ With only 8 outcomes, list them and read off $X$.
> "HT" in consecutive tosses appears once in HHT, HTH, HTT and THT. It is absent from HHH, THH, TTH and TTT.
> So $P(X=1) = \dfrac48 = \dfrac12$ and $P(X=0) = \dfrac12$.
> $\mu = \dfrac12$. Since $X^2 = X$, $E(X^2) = \dfrac12$ and $\sigma^2 = \dfrac12-\dfrac14 = \dfrac14$.
> $64\left(\dfrac12+\dfrac14\right) = 48$.
! $X$ cannot be 2 in three tosses, since two HT pairs need at least four.
@ m25-9|Application of derivatives
Let $f''(x)>0$ for all real $x$, and let $g(x) = 3f\!\left(\dfrac x3\right) + f(3-x)$. If $g$ is decreasing on $(0,\alpha)$ and increasing after that, then $\alpha$ is:
- $\dfrac74$
- $\dfrac23$
- $\dfrac94$
- $\dfrac73$
= 3
~ $f''>0$ means $f'$ is increasing, so comparing values of $f'$ is the same as comparing their inputs.
> $g'(x) = 3\cdot\dfrac13f'\!\left(\dfrac x3\right) - f'(3-x) = f'\!\left(\dfrac x3\right) - f'(3-x)$.
> $g$ decreases when $f'\!\left(\dfrac x3\right) < f'(3-x)$.
> Because $f'$ is increasing, this means $\dfrac x3 < 3-x$.
> $\dfrac{4x}{3} < 3$, so $x<\dfrac94$ and $\alpha = \dfrac94$.
! Do not forget the minus sign from differentiating $f(3-x)$.
@ m25-10|Conic sections
A hyperbola has foci $(1,14)$ and $(1,-12)$ and passes through $(1,6)$. The length of its latus rectum is:
- $\dfrac{144}{5}$
- $50$
- $\dfrac{288}{5}$
- $100$
= 3
~ The foci share an $x$-coordinate, so the transverse axis is vertical. The point $(1,6)$ lies on that axis, so it is a vertex.
> Centre: midpoint of the foci, $(1,1)$. Distance to a focus: $c = 13$.
> Distance from centre to vertex $(1,6)$: $a = 5$.
> $b^2 = c^2-a^2 = 169-25 = 144$.
> Latus rectum $= \dfrac{2b^2}{a} = \dfrac{288}{5}$.
! For an ellipse it is $b^2 = a^2-c^2$. Mixing the two up is the common error.
@ m25-11|Sequences and series
In an increasing geometric progression of positive terms, $a_1a_5 = 28$ and $a_2+a_4 = 29$. Then $a_6$ equals:
- 635
- 784
- 872
- 898
= 2
~ In a GP, terms equidistant from the ends have equal products: $a_1a_5 = a_2a_4$.
> So $a_2a_4 = 28$ and $a_2+a_4 = 29$. They are roots of $t^2-29t+28 = 0$, giving $1$ and $28$.
> The GP increases, so $a_2 = 1$ and $a_4 = 28$.
> $r^2 = \dfrac{a_4}{a_2} = 28$.
> $a_6 = a_4r^2 = 28\times28 = 784$.
! There is no need to find $r=\sqrt{28}$ or $a_1$. Jump by $r^2$ from $a_4$ to $a_6$.
@ m25-12|Matrices and determinants
$A$ is a $3\times3$ matrix with $\det A = -2$. If $\det\big(3\,\mathrm{adj}(-6\,\mathrm{adj}(3A))\big) = 2^n\cdot3^m$, find $4m+2n$.
= 104
~ For a $3\times3$ matrix: $|kA| = k^3|A|$ and $|\mathrm{adj}\,A| = |A|^2$. Work from the inside out.
> $|3A| = 27(-2) = -54$.
> $|\mathrm{adj}(3A)| = 54^2 = 2^2\cdot3^6$.
> $|-6\,\mathrm{adj}(3A)| = -216\cdot2^2\cdot3^6 = -2^3\cdot3^3\cdot2^2\cdot3^6 = -2^5\cdot3^9$.
> Its adjoint has determinant $(2^5\cdot3^9)^2 = 2^{10}\cdot3^{18}$.
> Multiplying the matrix by 3 multiplies the determinant by $27$: $2^{10}\cdot3^{21}$.
> $n=10$ and $m=21$, so $4m+2n = 84+20 = 104$.
! A scalar comes out of a $3\times3$ determinant cubed. Taking it out once is the classic slip.
@ m24-1|Permutations and combinations
$^{n-1}C_r = (k^2-8)\,{}^nC_{r+1}$ holds if and only if:
- $2\sqrt2 < k \le 3$
- $2\sqrt3 < k \le 3\sqrt2$
- $2\sqrt3 < k < 3\sqrt3$
- $2\sqrt2 < k < 2\sqrt3$
= 1
~ Turn the two binomial coefficients into a single ratio and ask what values it can take.
> $^nC_{r+1} = \dfrac{n}{r+1}\,{}^{n-1}C_r$, so $k^2-8 = \dfrac{r+1}{n}$.
> Since $r\ge0$ and $r+1\le n$, the ratio satisfies $0 < \dfrac{r+1}{n}\le1$.
> So $0 < k^2-8 \le 1$, which is $8 < k^2 \le 9$.
> For positive $k$: $2\sqrt2 < k\le3$.
! The right end is included, because $r+1=n$ is allowed.
@ m24-2|Coordinate geometry
A triangle has vertices $A(1,2)$, $B(-3,4)$ and $C(5,8)$. Its orthocentre is:
- $\left(\dfrac23,1\right)$
- $\left(-\dfrac73,2\right)$
- $(2,3)$
- $\left(\dfrac32,1\right)$
= 4
~ The orthocentre is where any two altitudes meet.
> Slope of $BC = \dfrac{8-4}{5+3} = \dfrac12$. The altitude from $A$ has slope $-2$: $y-2 = -2(x-1)$, or $y = 4-2x$.
> Slope of $AC = \dfrac{8-2}{5-1} = \dfrac32$. The altitude from $B$ has slope $-\dfrac23$: $y-4 = -\dfrac23(x+3)$, or $y = 2-\dfrac23x$.
> Equate: $4-2x = 2-\dfrac23x$, so $x = \dfrac32$ and $y=1$.
! An altitude from a vertex is perpendicular to the opposite side. Using the slope of a side through that vertex is a frequent mix-up.
@ m24-3|Sequences and series
The sequences $3, 9, 15, \dots$ ($25$ terms) and $3, 8, 13, \dots$ ($37$ terms) have how many terms in common?
- 3
- 4
- 5
- 6
= 3
~ Common terms of two APs form another AP whose difference is the LCM of the two differences.
> Last terms: $3+24\times6 = 147$ and $3+36\times5 = 183$. Common terms cannot exceed $147$.
> First common term is $3$. Common difference is $\mathrm{lcm}(6,5) = 30$.
> $3, 33, 63, 93, 123$. The next, $153$, is above $147$.
> So there are $5$.
! Use the smaller of the two last terms as the limit.
@ m24-4|Circles
For a non-zero $k$, the points $(2k,3k)$, $(0,0)$, $(1,0)$ and $(0,1)$ lie on one circle. Then $k$ equals:
- $\dfrac2{13}$
- $\dfrac5{13}$
- $\dfrac1{13}$
- $\dfrac{7}{13}$
= 2
~ The three fixed points form a right angle at the origin, so the segment from $(1,0)$ to $(0,1)$ is a diameter.
> Circle on that diameter: $x(x-1)+y(y-1) = 0$, or $x^2+y^2-x-y = 0$.
> Substitute $(2k,3k)$: $4k^2+9k^2-5k = 0$.
> $k(13k-5) = 0$, and $k\neq0$ gives $k = \dfrac5{13}$.
! Recognising the right angle avoids solving three equations for a general circle.
@ m24-5|Conic sections
The shortest distance between the parabola $y^2=4x$ and the circle $x^2+y^2-4x-16y+64=0$ is:
- $2\sqrt3-2$
- $3\sqrt2-3$
- $4\sqrt5-2$
- $2\sqrt5-2$
= 4
~ The shortest path to a circle points at its centre. So drop a normal from the centre to the parabola and subtract the radius.
> Circle: $(x-2)^2+(y-8)^2 = 4$. Centre $(2,8)$, radius $2$.
> Normal to $y^2=4x$ at $(t^2,2t)$: $y = -tx+2t+t^3$.
> Through $(2,8)$: $8 = -2t+2t+t^3$, so $t^3=8$ and $t=2$.
> Foot of the normal: $(4,4)$. Its distance from $(2,8)$ is $\sqrt{4+16} = 2\sqrt5$.
> Shortest distance $= 2\sqrt5-2$.
! Remember to subtract the radius. Here the $x$ terms cancel, leaving a one-line cubic.
@ m24-6|Coordinate geometry
Two lines through the origin trisect the part of $4x+5y=20$ that lies between the axes. The tangent of the angle between them is:
- $\sqrt3$
- $\dfrac13$
- $1$
- $\dfrac{30}{41}$
= 4
~ Find the two points that cut the segment into three equal parts, then use $\tan\theta = \left|\dfrac{m_1-m_2}{1+m_1m_2}\right|$.
> Intercepts are $(5,0)$ and $(0,4)$.
> Trisection points: $\left(\dfrac{10}3,\dfrac43\right)$ and $\left(\dfrac53,\dfrac83\right)$.
> Slopes from the origin: $m_1 = \dfrac25$ and $m_2 = \dfrac85$.
> $\tan\theta = \dfrac{\frac65}{1+\frac{16}{25}} = \dfrac65\cdot\dfrac{25}{41} = \dfrac{30}{41}$.
! The lines trisect the segment, not the right angle at the origin. Assuming $30^\circ$ leads to a wrong option.
@ m24-7|Complex numbers
How many complex numbers $z$ satisfy $|z+i| = |z-i| = |z-1|$?
- 1
- 2
- 3
- 4
= 1
~ Each equation says $z$ is equidistant from two fixed points. So $z$ is equidistant from $-i$, $i$ and $1$.
> These three points are not collinear, so they form a triangle.
> The only point equidistant from all three vertices is the circumcentre.
> $|z+i|=|z-i|$ puts $z$ on the real axis. $|z-i|=|z-1|$ puts it on $y=x$. They meet only at $z=0$.
! No algebra with $x+iy$ is needed. Three collinear points would have given no solution.
@ m24-8|Trigonometry
The equation $\cos2x - a\sin x = 2a-7$ has a real solution for $x$. The range of $a$ is:
- $-2\le a\le0$
- $2\le a\le6$
- $a\ge6$
- $6\le a\le8$
= 2
~ Write everything in $s=\sin x$, factorise, and require $-1\le s\le1$.
> $1-2s^2-as = 2a-7$, so $2s^2+as+2a-8 = 0$.
> Group: $2(s^2-4)+a(s+2) = 0$, so $(s+2)\big(2(s-2)+a\big) = 0$.
> $s=-2$ is impossible, so $s = \dfrac{4-a}{2}$.
> $-1\le\dfrac{4-a}2\le1$ gives $2\le a\le6$.
! A positive discriminant is not enough here. The root must also be a possible value of sine.
@ m24-9|Sets and relations
Let $S$ be the set of all subsets of $\{1,2,\dots,10\}$, and let $R = \{(a,b): a,b\in S,\ a\cap b\neq\varnothing\}$. The relation $R$ is:
- reflexive only
- symmetric only
- symmetric and transitive
- transitive only
= 2
~ Test each property and hunt for one counterexample. The empty set is the first thing to try.
> Reflexive? $\varnothing\cap\varnothing = \varnothing$, so $(\varnothing,\varnothing)\notin R$. Not reflexive.
> Symmetric? $a\cap b = b\cap a$, so yes.
> Transitive? Take $a=\{1\},\ b=\{1,2\},\ c=\{2\}$. Both $a\cap b$ and $b\cap c$ are non-empty, but $a\cap c=\varnothing$. Not transitive.
! If $S$ had been the non-empty subsets, $R$ would be reflexive too. Read which set is used.
@ m24-10|Complex numbers
Let $\omega$ be a root of $x^2+x+1=0$ with $(1+\omega)^7 = a+b\omega+c\omega^2$. A possible triplet $(a,b,c)$ is:
- $(2,3,4)$
- $(1,3,5)$
- $(3,3,2)$
- $(-1,5,4)$
= 3
~ Use $1+\omega+\omega^2=0$ and $\omega^3=1$.
> $1+\omega = -\omega^2$, so $(1+\omega)^7 = -\omega^{14} = -\omega^2$.
> The form is not unique, because you can add any multiple of $1+\omega+\omega^2=0$.
> So $-\omega^2 = k + k\omega + (k-1)\omega^2$. We need $a=b$ and $c=a-1$.
> $(3,3,2)$ fits.
! Comparing coefficients directly gives $(0,0,-1)$, which is not listed. The three powers are not independent.
@ m24-11|Definite integration
If $\displaystyle\int_0^1\frac{dx}{\sqrt{x+3}+\sqrt{x+1}} = A+B\sqrt2+C\sqrt3$ with $A,B,C$ rational, then $2A+3B+C$ equals:
- 3
- 4
- 5
- 6
= 1
~ Rationalise the denominator. The difference of the two surds' squares is a constant.
> $\dfrac{1}{\sqrt{x+3}+\sqrt{x+1}} = \dfrac{\sqrt{x+3}-\sqrt{x+1}}{2}$.
> Integrate: $\dfrac12\cdot\dfrac23\Big[(x+3)^{3/2}-(x+1)^{3/2}\Big]_0^1$.
> $= \dfrac13\Big[(8-3\sqrt3)-(2\sqrt2-1)\Big] = 3-\dfrac23\sqrt2-\sqrt3$.
> So $A=3$, $B=-\dfrac23$, $C=-1$, and $2A+3B+C = 6-2-1 = 3$.
! $4^{3/2}=8$ and $3^{3/2}=3\sqrt3$. Evaluate both limits carefully before collecting terms.
@ m24-12|Conic sections
For the ellipse $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$, the length of the chord whose midpoint is $\left(1,\dfrac25\right)$ is:
- $\dfrac{\sqrt{1681}}5$
- $\dfrac{\sqrt{1481}}5$
- $\dfrac{\sqrt{1781}}5$
- $\dfrac{\sqrt{1691}}5$
= 4
~ The chord with midpoint $(x_1,y_1)$ has equation $T=S_1$.
> $\dfrac{x}{25}+\dfrac{y}{40} = \dfrac1{25}+\dfrac{1}{100} = \dfrac1{20}$, which simplifies to $8x+5y=10$.
> Put $y=\dfrac{10-8x}5$ into the ellipse: $16x^2+(10-8x)^2 = 400$, so $4x^2-8x-15=0$.
> Difference of roots: $\dfrac{\sqrt{64+240}}{4} = \sqrt{19}$.
> The slope is $-\dfrac85$, so length $= \sqrt{19}\sqrt{1+\dfrac{64}{25}} = \sqrt{19}\cdot\dfrac{\sqrt{89}}5 = \dfrac{\sqrt{1691}}5$.
! Length is $|x_1-x_2|\sqrt{1+m^2}$. You never need the actual end points.
@ m24-13|Matrices and determinants
Let $f(x) = \begin{bmatrix}\cos x&-\sin x&0\\\sin x&\cos x&0\\0&0&1\end{bmatrix}$.
Statement I: $f(-x)$ is the inverse of $f(x)$.
Statement II: $f(x+y) = f(x)f(y)$.
- I is true, II is false
- I is false, II is true
- Both are true
- Both are false
= 3
~ $f(x)$ is a rotation by angle $x$ about the $z$-axis. Think about what rotations do.
> Rotating by $y$ and then by $x$ is the same as rotating by $x+y$, so $f(x)f(y) = f(x+y)$. Multiplying the matrices and using the sum formulas confirms it. II is true.
> Put $y=-x$ in II: $f(x)f(-x) = f(0) = I$. So $f(-x)$ is the inverse of $f(x)$. I is true.
! The inverse here is also the transpose, because rotation matrices are orthogonal.
@ m24-14|Differential equations
Let $x(t)$ and $y(t)$ satisfy $\dfrac{dx}{dt}+ax=0$ and $\dfrac{dy}{dt}+by=0$, with $x(0)=2$, $y(0)=1$ and $3y(1)=2x(1)$. The value of $t$ at which $x(t)=y(t)$ is:
- $\log_{2/3}2$
- $\log_43$
- $\log_34$
- $\log_{4/3}2$
= 4
~ Both are exponential decays. You only ever need the combination $e^{a-b}$.
> $x = 2e^{-at}$ and $y = e^{-bt}$.
> $3e^{-b} = 2\cdot2e^{-a}$, so $e^{a-b} = \dfrac43$.
> Setting $x=y$: $2e^{-at} = e^{-bt}$, so $e^{(a-b)t} = 2$.
> $\left(\dfrac43\right)^t = 2$, which gives $t = \log_{4/3}2$.
! You cannot find $a$ and $b$ separately, and you do not need to.
@ m24-15|Differentiation
Let $f(x) = x^3 + x^2f'(1) + xf''(2) + f'''(3)$. Find $f'(10)$.
= 202
~ $f'(1)$, $f''(2)$ and $f'''(3)$ are just constants. Differentiate, then substitute to find them.
> Let $p=f'(1)$ and $q=f''(2)$. Then $f'(x) = 3x^2+2px+q$ and $f''(x) = 6x+2p$.
> $f'(1) = p$ gives $3+2p+q = p$, so $p+q = -3$.
> $f''(2) = q$ gives $12+2p = q$.
> Solving: $3p+12 = -3$, so $p=-5$ and $q=2$.
> $f'(10) = 300-100+2 = 202$.
! $f'''(3)=6$, but it drops out on the first differentiation, so you never need it for $f'(10)$.
@ m24-16|Sequences and series
If $8 = 3 + \dfrac14(3+p) + \dfrac1{4^2}(3+2p) + \dfrac1{4^3}(3+3p)+\cdots$ to infinity, find $p$.
= 9
~ This is an arithmetico-geometric series. Split it into the part with 3 and the part with $p$.
> Part with 3: $3\left(1+\dfrac14+\dfrac1{16}+\cdots\right) = 3\cdot\dfrac{1}{1-\frac14} = 4$.
> Part with $p$: $p\displaystyle\sum_{k\ge1}\frac{k}{4^k} = p\cdot\frac{\frac14}{\left(1-\frac14\right)^2} = \frac{4p}{9}$.
> $4+\dfrac{4p}9 = 8$, so $p=9$.
! Learn $\displaystyle\sum_{k\ge1}kr^k = \frac{r}{(1-r)^2}$. It replaces the "multiply by $r$ and subtract" routine.
@ m24-17|Functions
A differentiable $f$ satisfies $f(x)-f(y) = \ln\dfrac xy + x - y$ for all positive $x,y$. Find $\displaystyle\sum_{k=1}^{20}f'\!\left(\frac1{k^2}\right)$.
= 2890
~ Treat $y$ as constant and differentiate with respect to $x$. This gives $f'$ without finding $f$.
> $f'(x) = \dfrac1x+1$.
> $f'\!\left(\dfrac1{k^2}\right) = k^2+1$.
> $\displaystyle\sum_{k=1}^{20}(k^2+1) = \frac{20\cdot21\cdot41}{6}+20 = 2870+20 = 2890$.
! Do not leave out the $+20$ that comes from adding 1 twenty times.
@ m24-18|Differential equations
The solution of $(2x+3y-2)\,dx+(4x+6y-7)\,dy=0$ with $y(0)=3$ is $\alpha x+\beta y+3\ln|2x+3y-\gamma| = 6$. Find $\alpha+2\beta+3\gamma$.
= 29
~ $2x+3y$ appears in both brackets, so substitute $t=2x+3y$.
> $\dfrac{dy}{dx} = -\dfrac{t-2}{2t-7}$.
> $\dfrac{dt}{dx} = 2+3\dfrac{dy}{dx} = \dfrac{2(2t-7)-3(t-2)}{2t-7} = \dfrac{t-8}{2t-7}$.
> $\displaystyle\int\frac{2t-7}{t-8}dt = \int\left(2+\frac9{t-8}\right)dt = 2t+9\ln|t-8| = x+C$.
> At $x=0,\ y=3$: $t=9$, so $C = 18$.
> $4x+6y+9\ln|2x+3y-8|-x = 18$. Divide by 3: $x+2y+3\ln|2x+3y-8| = 6$.
> $\alpha=1,\ \beta=2,\ \gamma=8$, so the sum is $1+4+24 = 29$.
! Match the constant on the right (6) before reading off $\alpha$ and $\beta$.
@ p36-1|Units and dimensions
A new unit of length is chosen so that the speed of light in vacuum is $1$ unit per second. Light from Venus takes $6$ min $40$ s to reach the Earth. Find the distance in the new unit.
= 400
~ In this unit the distance equals the travel time in seconds, because the speed is 1.
> Time $= 6\times60+40 = 400$ s.
> Distance $=$ speed $\times$ time $= 1\times400 = 400$ units.
! Do not bring in $3\times10^8$ m/s. That is the speed in metres per second, not in the new unit.
@ p36-2|Units and dimensions
The magnetic field strength is written as $H = \dfrac{x^p\,\varepsilon^q E^r}{t^s}$, where $x$ is distance, $\varepsilon$ permittivity, $E$ electric field and $t$ time. Find $p+q+r+s$.
= 4
~ $H$ is measured in A/m. Match the powers of $M$, $L$, $T$ and $A$ on both sides.
> $[H]=[AL^{-1}]$, $[\varepsilon]=[M^{-1}L^{-3}T^4A^2]$, $[E]=[MLT^{-3}A^{-1}]$.
> Mass: $-q+r=0$. Current: $2q-r=1$. So $q=r=1$.
> Length: $p-3+1=-1$, so $p=1$. Time: $4-3-s=0$, so $s=1$.
> The sum is $1+1+1+1=4$.
! $H$ here is not $B$. They differ by $\mu_0$, which has its own dimensions.
@ p36-3|Laws of motion
A car takes a level turn of radius $20$ m at $54$ km/h. A pendulum hangs from its ceiling. With $g=10$ m/s², the string settles at an angle to the vertical of:
- $\tan^{-1}\dfrac98$
- $\tan^{-1}\dfrac89$
- $\tan^{-1}\dfrac34$
- $45^\circ$
= 1
~ The horizontal part of the tension supplies the centripetal force on the bob.
> $v = 54\times\dfrac5{18} = 15$ m/s.
> $T\sin\theta = \dfrac{mv^2}{r}$ and $T\cos\theta = mg$, so $\tan\theta = \dfrac{v^2}{rg}$.
> $\tan\theta = \dfrac{225}{200} = \dfrac98$.
! Convert km/h first. The bob's mass and the string's length do not matter.
@ p36-4|Motion in a straight line
A balloon rises steadily at $10$ m/s. A stone is released from it at a height of $75$ m. With $g=10$ m/s², find the balloon's height in metres when the stone hits the ground.
= 125
~ The stone starts with the balloon's upward velocity, not from rest.
> Taking up as positive: $0 = 75+10t-5t^2$.
> $t^2-2t-15=0$, so $t=5$ s.
> In that time the balloon rises $10\times5=50$ m, to $75+50=125$ m.
! Treating the stone as dropped from rest gives $t=\sqrt{15}$ s, which is wrong.
@ p36-5|Ray optics
A biconvex lens of glass ($\mu=1.5$) has both radii $20$ cm. One face is silvered. At what distance in cm from the other face must an object be placed so that its image forms at the same place?
= 10
~ The silvered lens acts as a mirror. The image coincides with the object when the object is at that mirror's centre of curvature.
> Lens: $\dfrac1{f_l} = 0.5\left(\dfrac1{20}+\dfrac1{20}\right) = \dfrac1{20}$.
> Silvered face as a concave mirror: $f_m = 10$ cm.
> Light passes the lens twice: $\dfrac1F = \dfrac2{20}+\dfrac1{10} = \dfrac15$, so $F=5$ cm.
> Object distance $= 2F = 10$ cm.
! Count the lens twice and the mirror once.
@ p36-6|Motion in a plane
Two bodies are projected at the same speed and have the same horizontal range. Their times of flight are $5$ s and $10$ s. With $g=10$ m/s², find the range in metres.
= 250
~ Equal speed and equal range mean complementary angles $\theta$ and $90^\circ-\theta$.
> $T_1=\dfrac{2u\sin\theta}g$ and $T_2=\dfrac{2u\cos\theta}g$.
> $T_1T_2 = \dfrac{4u^2\sin\theta\cos\theta}{g^2} = \dfrac{2R}g$.
> $R = \dfrac{gT_1T_2}2 = \dfrac{10\times50}2 = 250$ m.
! You need neither the speed nor the angle. The product of the times is enough.
@ p36-7|Rotational motion
A solid cylinder of radius $R$ is set on a rough floor with forward speed $v_0=49$ m/s and angular speed $\dfrac{v_0}{4R}$ in the rolling sense. The coefficient of kinetic friction is $0.25$ and $g=9.8$ m/s². After how many seconds does it start pure rolling?
= 5
~ Friction slows the centre and speeds up the spin until $v=\omega R$.
> Linear: $v = v_0-\mu gt$.
> Angular: $\alpha = \dfrac{\mu mgR}{\frac12mR^2} = \dfrac{2\mu g}R$, so $\omega R = \dfrac{v_0}4+2\mu gt$.
> Set equal: $\dfrac34v_0 = 3\mu gt$, so $t=\dfrac{v_0}{4\mu g}$.
> $t = \dfrac{49}{4\times2.45} = 5$ s.
! The initial spin matters. Starting from $\omega=0$ gives a longer time.
@ p36-8|Mechanical properties of fluids
A liquid of density $600$ kg/m³ flows through a horizontal tube. The area is $1.0$ cm² at A and $20$ mm² at B. The speed at A is $10$ cm/s. Find $P_A-P_B$ in Pa.
= 72
~ Continuity gives the speed at B, then Bernoulli gives the pressure difference.
> $20$ mm² $=0.2$ cm², so $v_B = 10\times\dfrac{1.0}{0.2} = 50$ cm/s.
> At one level: $P_A-P_B = \tfrac12\rho(v_B^2-v_A^2)$.
> $=300(0.25-0.01) = 72$ Pa.
! $1$ cm² is $100$ mm², not $10$ mm².
@ p36-9|Mechanical properties of fluids
A liquid drop of radius $R$ falls with terminal velocity $v_1$. It breaks into $64$ identical droplets, each with terminal velocity $v_2$. Find $\dfrac{v_1}{v_2}$.
= 16
~ Terminal velocity in a viscous medium varies as the square of the radius.
> Volume is conserved: $R^3 = 64r^3$, so $r=\dfrac R4$.
> $v\propto r^2$, so $\dfrac{v_1}{v_2} = \left(\dfrac Rr\right)^2 = 16$.
! Using $64$ or $4$ means skipping one of the two steps.
@ p36-10|Thermodynamics
One mole of a diatomic gas (no vibration) is heated by $1.2^\circ$C in a cylinder with a piston of area $4$ cm². The piston moves out $25$ mm against $100$ kPa. With $R=8.3$ J/mol K, find the heat supplied in joules, to one decimal place.
= 25.9
~ First law: $Q = \Delta U + W$. Work each part out from the data given.
> $\Delta U = \tfrac52R\Delta T = 2.5\times8.3\times1.2 = 24.9$ J.
> $W = P\Delta V = 10^5\times4\times10^{-4}\times0.025 = 1$ J.
> $Q = 24.9+1 = 25.9$ J.
! Do not use $C_p\Delta T$. The data do not describe a constant-pressure process, and the work is given directly.
@ p36-11|Thermodynamics
A monatomic ideal gas at pressure $P$ and volume $V$ expands adiabatically to $27V$. The change in its internal energy is:
- $-\dfrac43PV$
- $-\dfrac89PV$
- $-\dfrac32PV$
- $\dfrac43PV$
= 1
~ Find the temperature ratio from $TV^{\gamma-1}$ = constant, then use $U=\tfrac32nRT$.
> $\gamma-1=\dfrac23$, so $\dfrac{T_2}{T_1} = 27^{-2/3} = \dfrac19$.
> $U_1 = \tfrac32PV$ and $U_2 = \tfrac16PV$.
> $\Delta U = \tfrac16PV-\tfrac32PV = -\tfrac43PV$.
! The gas does work with no heat supplied, so the sign must be negative.
@ p36-12|Oscillations
A mass on a spring oscillates with frequency $\nu_1$. The spring is cut in half and the same mass is hung from one half, giving frequency $\nu_2$. Then $\dfrac{\nu_2}{\nu_1}$ is:
- $2$
- $\sqrt2$
- $\dfrac1{\sqrt2}$
- $\dfrac12$
= 2
~ A shorter piece of the same spring is stiffer: $k\propto\dfrac1{\text{length}}$.
> Half the length means $k_2=2k_1$.
> $\nu = \dfrac1{2\pi}\sqrt{\dfrac km}$, so $\dfrac{\nu_2}{\nu_1}=\sqrt2$.
! Many students take the half spring as half as stiff. It is twice as stiff.
@ p36-13|Electromagnetic waves
A $15$ kW source emits $2.5\times10^{22}$ photons per second. Take $h=6.6\times10^{-34}$ J s. The radiation lies in the:
- infrared
- visible
- ultraviolet
- X-ray region
= 3
~ Power divided by photon rate is the energy per photon. That gives the wavelength.
> $E = \dfrac{15000}{2.5\times10^{22}} = 6\times10^{-19}$ J.
> $\lambda = \dfrac{hc}E = \dfrac{6.6\times10^{-34}\times3\times10^8}{6\times10^{-19}} = 3.3\times10^{-7}$ m $=330$ nm.
> Visible light starts near 400 nm, so 330 nm is ultraviolet.
! A high power does not mean high-energy photons. It can just mean many photons.
@ p36-15|Electromagnetic induction
A solenoid is $30$ cm long with $10$ turns per cm and area $5$ cm². Its current rises steadily from $2$ A to $4$ A in $3.14$ s. The induced emf is $\alpha\times10^{-5}$ V. Find $\alpha$. (Take $\pi=3.14$)
= 12
~ $\varepsilon = L\dfrac{dI}{dt}$ with $L=\mu_0n^2A\ell$.
> $n=1000$ per metre, so $L = 4\pi\times10^{-7}\times10^6\times5\times10^{-4}\times0.3 = 6\pi\times10^{-5}$ H.
> $\dfrac{dI}{dt} = \dfrac2{3.14}$ A/s.
> $\varepsilon = 6\pi\times10^{-5}\times\dfrac2\pi = 12\times10^{-5}$ V.
! Convert 10 turns per cm to 1000 per metre before squaring.
@ p36-16|Electrostatics
Charges $q_1=3\,\mu$C at $(2\hat i+3\hat j+3\hat k)$ m and $q_2=-4\,\mu$C at $(\hat i+\hat j+\hat k)$ m. The force on $q_2$, in units of $10^{-3}$ N, is:
- $4(\hat i+2\hat j+2\hat k)$
- $-4(\hat i+2\hat j+2\hat k)$
- $12(\hat i+2\hat j+2\hat k)$
- $4(2\hat i+\hat j+2\hat k)$
= 1
~ Find the size from Coulomb's law and the direction from attraction: $q_2$ is pulled towards $q_1$.
> Vector from $q_2$ to $q_1$: $\hat i+2\hat j+2\hat k$, of length $3$ m.
> $F = \dfrac{9\times10^9\times12\times10^{-12}}{9} = 12\times10^{-3}$ N.
> $\vec F = 12\times10^{-3}\cdot\dfrac{\hat i+2\hat j+2\hat k}3 = 4\times10^{-3}(\hat i+2\hat j+2\hat k)$ N.
! Divide by 3 to get a unit vector. Leaving it out makes the force three times too large.
@ p36-18|Dual nature of matter
Light of wavelengths $\lambda_1$ and $\lambda_2$ ejects photoelectrons of maximum kinetic energy $K_1$ and $K_2$ from the same metal. If $\lambda_1=2\lambda_2$, the work function is:
- $K_2-2K_1$
- $K_1-2K_2$
- $2K_2-K_1$
- $2K_1-K_2$
= 1
~ Write Einstein's equation twice and remove the photon energy.
> $K_1 = \dfrac{hc}{\lambda_1}-\phi$.
> $K_2 = \dfrac{hc}{\lambda_2}-\phi = \dfrac{2hc}{\lambda_1}-\phi = 2(K_1+\phi)-\phi$.
> $K_2 = 2K_1+\phi$, so $\phi = K_2-2K_1$.
! The shorter wavelength $\lambda_2$ has the larger photon energy, so $K_2>2K_1$. Use that to check the sign.
@ p36-21|Current electricity
A capacitor of $1\,\mu$F is filled with an insulator of resistivity $10^{13}\ \Omega$ m, and its leakage resistance is $17.7\times10^{14}\ \Omega$. The relative permittivity is $\alpha\times10^7$. With $\varepsilon_0=8.85\times10^{-12}$ F/m, find $\alpha$.
= 2
~ For any leaky capacitor, $RC=\rho\varepsilon$. The shape cancels.
> $R=\dfrac{\rho d}A$ and $C=\dfrac{\varepsilon_0\varepsilon_rA}d$, so $RC = \rho\varepsilon_0\varepsilon_r$.
> $RC = 17.7\times10^{14}\times10^{-6} = 1.77\times10^9$ s.
> $\varepsilon_r = \dfrac{1.77\times10^9}{10^{13}\times8.85\times10^{-12}} = \dfrac{1.77\times10^9}{88.5} = 2\times10^7$.
! The values are not realistic, but the method is. Do not waste time finding the plate area.
@ p36-22|Wave optics
A telescope must resolve an angle of $3.0\times10^{-7}$ rad at $500$ nm. Find the smallest objective diameter in cm, to the nearest integer.
= 203
~ Rayleigh's limit for a circular aperture: $\theta = \dfrac{1.22\lambda}a$.
> $a = \dfrac{1.22\times500\times10^{-9}}{3.0\times10^{-7}}$.
> $=2.033$ m $\approx 203$ cm.
! Leaving out 1.22 gives 167 cm. That factor belongs to circular openings.
@ p36-23|Moving charges and magnetism
A particle of mass $5$ mg and charge $5\pi\times10^{-6}$ C has velocity $(3\hat i+2\hat k)\times10^{-2}$ m/s in a field $0.1\hat k$ T. How many metres does it move along $\hat k$ in $5$ revolutions?
= 2
~ The velocity along the field is unaffected. The part across the field makes it circle, so the path is a helix.
> $T = \dfrac{2\pi m}{qB} = \dfrac{2\pi\times5\times10^{-6}}{5\pi\times10^{-6}\times0.1} = 20$ s.
> Five revolutions take $100$ s.
> Distance $=2\times10^{-2}\times100 = 2$ m.
! $5$ mg is $5\times10^{-6}$ kg, not $5\times10^{-3}$ kg.
@ p36-25|Motion in a straight line
Bodies of mass $3.4$ kg and $2.5$ kg start at $5$ m/s and $12$ m/s and accelerate uniformly. They cover $104$ m and $129$ m respectively in their fifth second. After $10$ s the ratio of their momenta is $\dfrac x8$. Find $x$.
= 9
~ Distance in the $n$th second: $s_n = u+\dfrac a2(2n-1)$.
> First: $104 = 5+4.5a_1$, so $a_1=22$. Second: $129=12+4.5a_2$, so $a_2=26$ (m/s²).
> After $10$ s: $v_1 = 225$ and $v_2=272$ m/s.
> Momenta: $3.4\times225 = 765$ and $2.5\times272=680$.
> $\dfrac{765}{680} = \dfrac98$, so $x=9$.
! The distance in the fifth second is not the distance in five seconds.
@ c36-1|Mole concept
Match each sample with its number of atoms in units of $10^{-4}N_A$.
A. $1.8$ mg water, B. $9.8$ mg $\mathrm{H_2SO_4}$, C. $1.8$ mg carbon, D. $5.85$ mg NaCl.
I. $2$, II. $1.5$, III. $3$, IV. $7$
- A-III, B-IV, C-II, D-I
- A-II, B-IV, C-III, D-I
- A-III, B-I, C-II, D-IV
- A-I, B-IV, C-II, D-III
= 1
~ Find the moles, then multiply by atoms per formula unit.
> Water: $10^{-4}$ mol $\times3 = 3$. Sulphuric acid: $10^{-4}$ mol $\times7=7$.
> Carbon: $\dfrac{1.8\times10^{-3}}{12} = 1.5\times10^{-4}$ mol of atoms, so $1.5$.
> NaCl: $10^{-4}$ mol $\times2=2$.
! Molecules and atoms are different counts. One $\mathrm{H_2SO_4}$ has seven atoms.
@ c36-3|Chemical bonding
$\mathrm{BrF_3}$ ionises by itself into $\mathrm{BrF_2^+}$ and $\mathrm{BrF_4^-}$. The shapes of the cation and anion are:
- linear and tetrahedral
- bent and square planar
- bent and tetrahedral
- linear and square planar
= 2
~ Count electron pairs around bromine, then look only at the atoms.
> $\mathrm{BrF_2^+}$: $7-1=6$ electrons, two used in bonds, so 2 bond pairs and 2 lone pairs. That is bent.
> $\mathrm{BrF_4^-}$: $7+1=8$ electrons, four used in bonds, so 4 bond pairs and 2 lone pairs.
> The two lone pairs sit opposite each other, leaving a square plane.
! Remember the charge when counting: take one away for the cation and add one for the anion.
@ c36-4|Solutions
Which statements are incorrect for dilute solutions?
(A) For water, $K_b$ is larger than $K_f$. (B) For the same aqueous solution, the rise in boiling point is larger than the fall in freezing point. (C) Osmotic pressure is the preferred method for molar masses of proteins and polymers. (D) Benzoic acid forms dimers in benzene.
- (A) and (B)
- (A) and (C)
- (B) and (D)
- (C) and (D)
= 1
~ Compare the constants for water: $K_b=0.52$ and $K_f=1.86$ K kg/mol.
> (A) is incorrect, since $0.52<1.86$.
> (B) is incorrect. Both effects use the same molality, so the larger constant gives the larger change, and that is freezing.
> (C) is correct: osmotic pressure is measurable at room temperature even for tiny molar concentrations.
> (D) is correct: hydrogen bonding pairs the molecules in a non-polar solvent.
! The question asks for the incorrect ones. Under time pressure it is easy to pick the true pair.
@ c36-5|Equilibrium
Given $2xy\rightleftharpoons x_2+y_2$ with $K_1=2.5\times10^5$ and $xy+\tfrac12z_2\rightleftharpoons xyz$ with $K_2=5\times10^{-3}$, find $K_3$ for $\tfrac12x_2+\tfrac12y_2+\tfrac12z_2\rightleftharpoons xyz$.
- $1\times10^{-5}$
- $2.5\times10^{-3}$
- $2.5$
- $1\times10^{-3}$
= 1
~ Reverse a reaction: invert $K$. Halve it: take the square root. Add reactions: multiply.
> Reversing and halving the first gives $\tfrac12x_2+\tfrac12y_2\rightleftharpoons xy$ with $K=\dfrac1{\sqrt{2.5\times10^5}}$.
> $\sqrt{2.5\times10^5} = 500$, so $K=2\times10^{-3}$.
> Add the second: $K_3 = 2\times10^{-3}\times5\times10^{-3} = 10^{-5}$.
! Forgetting to reverse gives $500\times0.005=2.5$, which is listed.
@ c36-6|Electrochemistry
If $E^\circ(\mathrm{Fe^{2+}/Fe}) = X$ and $E^\circ(\mathrm{Fe^{3+}/Fe})=Y$, then $E^\circ(\mathrm{Fe^{3+}/Fe^{2+}})$ is:
- $Y-X$
- $3Y-2X$
- $2X-3Y$
- $3Y+2X$
= 2
~ Electrode potentials do not add, but Gibbs energies do. Use $\Delta G^\circ=-nFE^\circ$.
> $\mathrm{Fe^{3+}+3e^-\to Fe}$: $\Delta G=-3FY$. $\mathrm{Fe^{2+}+2e^-\to Fe}$: $\Delta G=-2FX$.
> Subtract to get $\mathrm{Fe^{3+}+e^-\to Fe^{2+}}$: $\Delta G = -3FY+2FX$.
> This equals $-1\cdot FE^\circ$, so $E^\circ = 3Y-2X$.
! $Y-X$ ignores that the two reactions involve different numbers of electrons.
@ c36-8|Periodic properties
Match the outer configurations (all with $n=2$) with first ionisation energies in kJ/mol.
A. $ns^2$, B. $ns^2np^1$, C. $ns^2np^3$, D. $ns^2np^6$
I. $2080$, II. $899$, III. $800$, IV. $1402$
- A-II, B-III, C-IV, D-I
- A-III, B-II, C-IV, D-I
- A-II, B-III, C-I, D-IV
- A-IV, B-III, C-II, D-I
= 1
~ With $n=2$ these are Be, B, N and Ne.
> Neon has a complete shell, so it has the highest value: $2080$.
> Nitrogen has a half-filled $2p$ subshell: $1402$.
> Beryllium (filled $2s$) is above boron, whose lone $2p$ electron is easier to remove: $899$ and $800$.
! Ionisation energy usually rises across a period, but Be to B is a dip.
@ c36-9|p-block elements
For the group 15 hydrides from $\mathrm{NH_3}$ to $\mathrm{BiH_3}$, which are correct?
(A) Reducing character increases. (B) Tendency to donate the lone pair decreases. (C) Thermal stability decreases. (D) The H–E–H angle decreases from $\mathrm{NH_3}$ to $\mathrm{SbH_3}$.
- (A) and (C) only
- (A), (B) and (C) only
- (B) and (D) only
- (A), (B), (C) and (D)
= 4
~ Going down the group the central atom grows, and the E–H bond gets longer and weaker.
> Weaker bonds mean lower stability (C) and easier release of hydrogen, so stronger reducing action (A).
> The lone pair spreads over a larger atom, so it is donated less readily (B).
> Bond pairs move further from the centre and repel less, so the angle shrinks: $107.8^\circ$, $93.6^\circ$, $91.8^\circ$, $91.3^\circ$ (D).
! All four trends share one cause. Learn the cause, not four separate lists.
@ c36-15|Hydrocarbons
$n$-Butane is chlorinated in light to give an optically active monochloride P. How many dichloro compounds can form on further chlorination of P, ignoring stereoisomers?
= 4
~ P must have a chiral carbon, so it is 2-chlorobutane. Replace one H at each different carbon.
> P is $\mathrm{CH_3CHClCH_2CH_3}$. All four carbons are different.
> Chlorine at C1, C2, C3 and C4 gives 1,2-, 2,2-, 2,3- and 1,3-dichlorobutane.
> That is $4$ compounds.
! Substitution at C4 gives 2,4-dichlorobutane, which is renumbered as 1,3-.
@ c36-21|Coordination compounds
How many of these are paramagnetic? $[\mathrm{MnBr_4}]^{2-}$, $[\mathrm{NiCl_4}]^{2-}$, $[\mathrm{Ni(CN)_4}]^{2-}$, $[\mathrm{Ni(CO)_4}]$, $[\mathrm{CoF_6}]^{3-}$, $[\mathrm{Fe(CN)_6}]^{4-}$, $[\mathrm{Mn(CN)_6}]^{3-}$, $[\mathrm{Ti(CN)_6}]^{3-}$, $[\mathrm{Cu(H_2O)_6}]^{2+}$, $[\mathrm{Co(C_2O_4)_3}]^{3-}$
= 6
~ For each: find the $d$ count, decide high or low spin, and check for unpaired electrons.
> Paramagnetic: $[\mathrm{MnBr_4}]^{2-}$ ($d^5$, 5 unpaired), $[\mathrm{NiCl_4}]^{2-}$ ($d^8$ tetrahedral, 2), $[\mathrm{CoF_6}]^{3-}$ ($d^6$ high spin, 4).
> Also $[\mathrm{Mn(CN)_6}]^{3-}$ ($d^4$ low spin, 2), $[\mathrm{Ti(CN)_6}]^{3-}$ ($d^1$, 1) and $[\mathrm{Cu(H_2O)_6}]^{2+}$ ($d^9$, 1).
> Diamagnetic: $[\mathrm{Ni(CN)_4}]^{2-}$ (square planar), $[\mathrm{Ni(CO)_4}]$ ($d^{10}$), and the low-spin $d^6$ complexes $[\mathrm{Fe(CN)_6}]^{4-}$ and $[\mathrm{Co(C_2O_4)_3}]^{3-}$.
> The count is $6$.
! Low spin does not always mean diamagnetic. Low-spin $d^4$ still has two unpaired electrons.
@ c36-22|Aldehydes and ketones
Benzene gives $x$ with CO and HCl (anhydrous $\mathrm{AlCl_3}$/CuCl), and $y$ with $\mathrm{CH_3COCl}$ and $\mathrm{AlCl_3}$. Heating $x$ and $y$ with alkali gives $z$. How many $\pi$ electrons are in one molecule of $z$?
= 16
~ Recognise three named reactions: Gattermann–Koch, Friedel–Crafts acylation and crossed aldol condensation.
> $x$ is benzaldehyde and $y$ is acetophenone.
> They condense to $z=\mathrm{C_6H_5CH{=}CHCOC_6H_5}$ (chalcone).
> $\pi$ electrons: two rings $2\times6=12$, one C=C gives $2$, one C=O gives $2$. Total $16$.
! The question counts electrons, not bonds. There are 8 $\pi$ bonds.
@ c36-23|Atomic structure
Photons have wavelengths $\lambda_1=2000$ Å and $\lambda_2=6000$ Å. Find $\dfrac{E_1}{E_2}$.
= 3
~ Photon energy is inversely proportional to wavelength.
> $\dfrac{E_1}{E_2} = \dfrac{\lambda_2}{\lambda_1} = \dfrac{6000}{2000} = 3$.
! The ratio flips. Writing $\lambda_1/\lambda_2$ gives $1/3$.
@ c36-24|Chemical thermodynamics
For $\mathrm{2H_2S(g)+3O_2(g)\to2H_2O(l)+2SO_2(g)}$, the standard enthalpies of formation in kJ/mol are $\mathrm{H_2S}$ $-20.1$, $\mathrm{H_2O(l)}$ $-286.0$ and $\mathrm{SO_2}$ $-297.0$. Find the magnitude of $\Delta H$ in kJ, to the nearest integer.
= 1126
~ $\Delta H = \sum\Delta_fH(\text{products})-\sum\Delta_fH(\text{reactants})$, with $\mathrm{O_2}$ counted as zero.
> Products: $2(-286.0)+2(-297.0) = -1166.0$.
> Reactants: $2(-20.1)=-40.2$.
> $\Delta H = -1166.0+40.2 = -1125.8$ kJ, with magnitude about $1126$.
! Multiply by the coefficients. The reaction as written burns two moles of $\mathrm{H_2S}$.
@ c36-25|Equilibrium
A vessel holds $\mathrm{CaCO_3}$, CaO and carbon in equilibrium: $\mathrm{CaCO_3\rightleftharpoons CaO+CO_2}$ with $K_p=0.08$ atm, and $\mathrm{C+CO_2\rightleftharpoons2CO}$ with $K_p=2$ atm. Find the partial pressure of CO in units of $10^{-1}$ atm.
= 4
~ The first equilibrium fixes the pressure of $\mathrm{CO_2}$. Feed that into the second.
> Solids do not appear, so $p_{\mathrm{CO_2}} = 0.08$ atm.
> $\dfrac{p_{\mathrm{CO}}^2}{p_{\mathrm{CO_2}}}=2$ gives $p_{\mathrm{CO}}^2 = 0.16$.
> $p_{\mathrm{CO}} = 0.4$ atm $=4\times10^{-1}$ atm.
! As long as solid $\mathrm{CaCO_3}$ remains, the $\mathrm{CO_2}$ used up is replaced, so its pressure stays at 0.08 atm.
@ m36-1|Sets and relations
On $\{-2,-1,0,1,2\}$, let $(a,b)\in R$ if $1+ab>0$.
Statement I: $R$ has $17$ elements. Statement II: $R$ is an equivalence relation.
- I is true, II is false
- I is false, II is true
- Both are true
- Both are false
= 1
~ Count the pairs that fail. Then test transitivity using 0, which relates to everything.
> The pair fails when $ab\le-1$, so one number is positive and the other negative. That is $2\times2\times2=8$ ordered pairs.
> $25-8=17$, so I is true.
> $(1,0)$ and $(0,-1)$ are in $R$, but $(1,-1)$ gives $1-1=0$, which is not positive. Not transitive, so II is false.
! It is reflexive and symmetric, which makes it tempting to stop checking.
@ m36-2|Complex numbers
How many complex numbers $z$ satisfy both $|z-(4+8i)|=\sqrt{10}$ and $|z-(3+5i)|+|z-(5+11i)|=4\sqrt5$?
= 2
~ The first is a circle and the second is an ellipse. Compare the circle's radius with the ellipse's semi-axes.
> Foci $(3,5)$ and $(5,11)$: centre $(4,8)$, the same as the circle's. Distance between foci $=\sqrt{4+36}=2\sqrt{10}$, so $c=\sqrt{10}$.
> $2a=4\sqrt5$, so $a^2=20$ and $b^2=20-10=10$.
> The circle's radius is $\sqrt{10}=b$. It touches the ellipse from inside at the ends of the minor axis.
> There are $2$ such points.
! A radius between $b$ and $a$ would give 4 points. Equality is a special case.
@ m36-3|Matrices and determinants
The system $x+y+z=6$, $x+2y+5z=10$, $2x+3y+\lambda z=\mu$ has infinitely many solutions. Find $\lambda+\mu$.
= 22
~ The third equation must be a combination of the first two.
> The coefficients of $x$ and $y$ are $1+1=2$ and $1+2=3$. So it is the sum of the first two.
> $\lambda = 1+5=6$ and $\mu=6+10=16$.
> $\lambda+\mu=22$.
! Spotting the sum is faster than Cramer's rule, but check both $x$ and $y$ before trusting it.
@ m36-4|Matrices and determinants
Let $A=\begin{bmatrix}\alpha&1&2\\2&3&0\\0&4&5\end{bmatrix}$ and $B=\begin{bmatrix}1&0&0\\0&-5\alpha&0\\0&4\alpha&-2\alpha\end{bmatrix}+\mathrm{adj}\,A$. If $\det B=66$, find $\det(\mathrm{adj}\,A)$.
= 441
~ Work out the adjoint. The matrix added to it is designed to cancel the awkward terms.
> $\mathrm{adj}\,A=\begin{bmatrix}15&3&-6\\-10&5\alpha&4\\8&-4\alpha&3\alpha-2\end{bmatrix}$, so $B=\begin{bmatrix}16&3&-6\\-10&0&4\\8&0&\alpha-2\end{bmatrix}$.
> Expand along column 2: $\det B=-3\big(-10(\alpha-2)-32\big)=30\alpha+36$.
> $30\alpha+36=66$ gives $\alpha=1$.
> $\det A = 1(15)-1(10)+2(8)=21$, so $\det(\mathrm{adj}\,A)=21^2=441$.
! The adjoint is the transpose of the cofactor matrix. Skipping the transpose ruins the cancellation.
@ m36-5|Trigonometry
Let $\alpha$ be the sum of the first $40$ terms of $3+4+8+9+13+14+\cdots$. If $(\tan\beta)^{\alpha/1020}$ is a root of $x^2+x-2=0$ with $0<\beta<\dfrac\pi2$, find $\sin^2\beta+3\cos^2\beta$.
= 2
~ Pair the terms to get an ordinary AP.
> Pairs: $7,17,27,\dots$ ($20$ pairs). Sum $=\dfrac{20}2(14+19\times10)=2040$.
> The exponent is $\dfrac{2040}{1020}=2$.
> Roots of the quadratic are $1$ and $-2$. Since $\tan^2\beta>0$, $\tan^2\beta=1$ and $\beta=\dfrac\pi4$.
> $\dfrac12+\dfrac32=2$.
! $40$ terms make $20$ pairs. Using 40 pairs changes the exponent.
@ m36-6|Probability
A person travels by bus, scooter or car with probabilities $\dfrac25,\dfrac15,\dfrac25$ and is late with probabilities $\dfrac15,\dfrac13,\dfrac14$ respectively. Given that the person was late, the probability that they took the bus is:
- $\dfrac{12}{37}$
- $\dfrac{10}{37}$
- $\dfrac{15}{37}$
- $\dfrac{2}{25}$
= 1
~ Bayes' theorem: the share of lateness that comes from the bus.
> Bus: $\dfrac25\cdot\dfrac15=\dfrac{12}{150}$. Scooter: $\dfrac15\cdot\dfrac13=\dfrac{10}{150}$. Car: $\dfrac25\cdot\dfrac14=\dfrac{15}{150}$.
> Total: $\dfrac{37}{150}$.
> $P(\text{bus}\mid\text{late})=\dfrac{12}{37}$.
! $\dfrac2{25}$ is the chance of taking the bus and being late. The question is conditional.
@ m36-7|Statistics
One set of $4$ observations has mean $1$ and variance $13$. Another set of $6$ has mean $2$ and variance $1$. Find the variance of all $10$ observations together, to two decimal places.
= 6.04
~ Variances do not average. Rebuild $\sum x^2$ from $\sum x^2=n(\sigma^2+\bar x^2)$.
> First set: $4(13+1)=56$. Second set: $6(1+4)=30$. Total $=86$.
> Combined mean: $\dfrac{4+12}{10}=1.6$.
> Variance: $\dfrac{86}{10}-1.6^2=8.6-2.56=6.04$.
! A weighted average of the variances gives 5.8. It misses the spread between the two means.
@ m36-8|Binomial theorem
If $26\left[\dfrac{2^3}3\,{}^{12}C_2+\dfrac{2^5}5\,{}^{12}C_4+\cdots+\dfrac{2^{13}}{13}\,{}^{12}C_{12}\right]=3^{13}-\alpha$, find $\alpha$.
= 51
~ Terms like $\dfrac{2^{k+1}}{k+1}\,{}^{12}C_k$ come from integrating $(1+x)^{12}$ from $0$ to $2$. To keep even $k$, average with $(1-x)^{12}$.
> $S=\displaystyle\int_0^2\frac{(1+x)^{12}+(1-x)^{12}}2dx=\frac12\left[\frac{3^{13}-1}{13}+\frac2{13}\right]=\frac{3^{13}+1}{26}$.
> $S$ includes the $k=0$ term, which is $2$. The bracket is $S-2$.
> $26(S-2)=3^{13}+1-52=3^{13}-51$, so $\alpha=51$.
! The series starts from $^{12}C_2$. Forgetting to remove the $k=0$ term gives $\alpha=-1$.
@ m36-9|Permutations and combinations
In how many ways can $4$ different books be put into $3$ different bags so that no bag is empty?
= 36
~ One bag must get two books and the others one each.
> Choose the pair: $^4C_2=6$.
> Assign the three groups to three bags: $3!=6$.
> Total: $36$. Check by inclusion–exclusion: $3^4-3\cdot2^4+3=36$.
! The order of books inside a bag does not matter, so do not multiply by another $2!$.
@ m36-10|Coordinate geometry
A variable line through the intersection of $4x+3y-1=0$ and $3x+4y-1=0$ meets the axes at P and Q. The locus of the midpoint of PQ is:
- $x+y=14xy$
- $x+y=7xy$
- $2(x+y)=7xy$
- $x+y=2xy$
= 1
~ Write the line using its midpoint. If the midpoint is $(h,k)$, the intercepts are $2h$ and $2k$.
> Solving the two lines gives the fixed point $\left(\dfrac17,\dfrac17\right)$.
> The line is $\dfrac x{2h}+\dfrac y{2k}=1$. Put in the point: $\dfrac1{14h}+\dfrac1{14k}=1$.
> Multiply by $14hk$: $h+k=14hk$.
! Using $h$ and $k$ themselves as intercepts gives $x+y=7xy$.
@ m36-11|Conic sections
OP and OQ are perpendicular chords through the vertex O of $y^2=4x$. Find the length of the latus rectum of the locus of the midpoint of PQ.
= 2
~ Use parameters $t_1,t_2$. Perpendicular chords from the vertex give $t_1t_2=-4$.
> P is $(t_1^2,2t_1)$, so OP has slope $\dfrac2{t_1}$. The product $\dfrac4{t_1t_2}=-1$ gives $t_1t_2=-4$.
> Midpoint: $h=\dfrac{t_1^2+t_2^2}2$ and $k=t_1+t_2$.
> $k^2=2h+2t_1t_2=2h-8$, so the locus is $y^2=2(x-4)$.
> Its latus rectum is $2$.
! The shift to $x-4$ does not change the latus rectum. Read off the coefficient of $x$.
@ m36-12|Inverse trigonometric functions
Let $\alpha=3\sin^{-1}\dfrac6{11}$ and $\beta=3\cos^{-1}\dfrac49$.
Statement I: $\cos(\alpha+\beta)>0$. Statement II: $\cos\alpha<0$.
- I is true, II is false
- I is false, II is true
- Both are true
- Both are false
= 3
~ Only the quadrants matter, so compare with angles you know.
> $\dfrac6{11}>\dfrac12$ means $\sin^{-1}\dfrac6{11}>30^\circ$ (about $33.1^\circ$). So $\alpha\approx99.2^\circ$ and $\cos\alpha<0$. II is true.
> $\dfrac49<\dfrac12$ means $\cos^{-1}\dfrac49>60^\circ$ (about $63.6^\circ$). So $\beta\approx190.8^\circ$.
> $\alpha+\beta\approx290^\circ$, in the fourth quadrant, where cosine is positive. I is true.
! Knowing only $\alpha>90^\circ$ and $\beta>180^\circ$ gives a sum above $270^\circ$. Also check that it stays below $450^\circ$.
@ m36-13|Limits and continuity
Let $f(x)=e^{\sin|x|}-|x|$.
Statement I: $f$ is differentiable for all real $x$. Statement II: $f$ is increasing on $\left(-\pi,-\dfrac\pi2\right)$.
- I is true, II is false
- I is false, II is true
- Both are true
- Both are false
= 3
~ The only doubtful point is $x=0$, where $|x|$ has a corner. See whether the two corners cancel.
> For $x>0$: $f'(x)=e^{\sin x}\cos x-1$, which tends to $1-1=0$ as $x\to0^+$.
> $f$ is even, so the left derivative at $0$ is also $0$. I is true.
> For $x<0$: $f(x)=e^{-\sin x}+x$, so $f'(x)=1-\cos x\,e^{-\sin x}$.
> On $\left(-\pi,-\dfrac\pi2\right)$, $\cos x<0$, so $f'(x)>1$. II is true.
! Seeing $|x|$ does not prove a function is not differentiable at $0$. Work out both one-sided derivatives.
@ m36-14|Vectors
Let $\vec a=4\hat i-\hat j+3\hat k$ and $\vec b=10\hat i+2\hat j-\hat k$. If $2(\vec a\times\vec b)+3(\vec b\times\vec c)=\vec0$ and $\vec a\cdot\vec c=15$, find $\vec c\cdot(\hat i+\hat j-3\hat k)$.
= -5
~ Combine the cross products into one. A zero cross product means parallel vectors.
> $2(\vec a\times\vec b)=-\vec b\times2\vec a$, so $\vec b\times(3\vec c-2\vec a)=\vec0$ and $3\vec c=2\vec a+\lambda\vec b$.
> Dot with $\vec a$: $45=2(26)+\lambda(35)$, so $\lambda=-\dfrac15$.
> $3\vec c=(8,-2,6)-(2,\,0.4,\,-0.2)=(6,\,-2.4,\,6.2)$.
> $3\vec c\cdot(1,1,-3)=6-2.4-18.6=-15$, so the answer is $-5$.
! Keep the order of a cross product. Swapping the factors changes the sign.
@ m36-16|Definite integration
$\displaystyle\int_0^2\sqrt{\frac{x(x^2+x+1)}{(x+1)(x^4+x^2+1)}}\,dx$ equals:
- $\dfrac23\ln(3+2\sqrt2)$
- $\dfrac13\ln(3+2\sqrt2)$
- $\dfrac23\ln(3-2\sqrt2)$
- $\ln(3+2\sqrt2)$
= 1
~ Factorise $x^4+x^2+1=(x^2+x+1)(x^2-x+1)$ and watch it collapse.
> The integrand becomes $\sqrt{\dfrac x{(x+1)(x^2-x+1)}}=\dfrac{\sqrt x}{\sqrt{x^3+1}}$.
> Put $u=x^{3/2}$, so $du=\tfrac32\sqrt x\,dx$: the integral is $\dfrac23\displaystyle\int_0^{2\sqrt2}\frac{du}{\sqrt{u^2+1}}$.
> $=\dfrac23\ln\left(u+\sqrt{u^2+1}\right)\Big|_0^{2\sqrt2}=\dfrac23\ln(2\sqrt2+3)$.
! Change the limits with the substitution: $x=2$ gives $u=2^{3/2}=2\sqrt2$.
@ m36-17|Differential equations
Let $x\sqrt{1-x^2}\,dy+\left(y\sqrt{1-x^2}-x\cos^{-1}x\right)dx=0$ for $0<x<1$, with $y\to1$ as $x\to1^-$. Then $y\!\left(\dfrac12\right)$ equals:
- $3-\dfrac\pi{\sqrt3}$
- $3+\dfrac\pi{\sqrt3}$
- $2-\dfrac\pi{\sqrt3}$
- $3-\dfrac\pi{2\sqrt3}$
= 1
~ Divide to get a linear equation whose left side is the derivative of $xy$.
> $\dfrac{dy}{dx}+\dfrac yx=\dfrac{\cos^{-1}x}{\sqrt{1-x^2}}$, so $\dfrac{d}{dx}(xy)=\dfrac{x\cos^{-1}x}{\sqrt{1-x^2}}$.
> By parts: $xy=-\sqrt{1-x^2}\cos^{-1}x-x+C$.
> As $x\to1$, $1=0-1+C$, so $C=2$.
> At $x=\dfrac12$: $\dfrac y2=-\dfrac{\sqrt3}2\cdot\dfrac\pi3-\dfrac12+2$, so $y=3-\dfrac\pi{\sqrt3}$.
! In the integration by parts, the derivative of $\cos^{-1}x$ brings a second minus sign, which leaves $-x$.
@ m36-18|Area under curves
Let $f(x)=\dfrac{x-1}{x+1}$, and let $f^n$ mean $f$ applied $n$ times. If $g(x)=-f^{26}(x)$, the area bounded by $y=g(x)$, $2y=2x-3$, $y=0$ and $x=4$ is:
- $\dfrac18+\ln2$
- $\dfrac14+\ln2$
- $\dfrac18+2\ln2$
- $\dfrac12+\ln2$
= 1
~ Repeated composition usually cycles. Compute $f^2$ and look for a pattern.
> $f^2(x)=-\dfrac1x$, so $f^4(x)=x$. Since $26=4\times6+2$, $f^{26}(x)=-\dfrac1x$ and $g(x)=\dfrac1x$.
> The line $y=x-\dfrac32$ meets $y=\dfrac1x$ where $2x^2-3x-2=0$, so $x=2$. It crosses the axis at $x=\dfrac32$.
> Triangle under the line from $\dfrac32$ to $2$: $\dfrac12\cdot\dfrac12\cdot\dfrac12=\dfrac18$.
> Under the curve from $2$ to $4$: $\ln2$. Total: $\dfrac18+\ln2$.
! Sketch it. The boundary changes from the line to the curve at $x=2$.
@ m36-19|Definite integration
Let $f(x)=\dfrac13$ for $x\le\dfrac\pi2$ and $f(x)=\dfrac{b(1-\sin x)}{(\pi-2x)^2}$ for $x>\dfrac\pi2$. If $f$ is continuous, find $\displaystyle\int_0^{3b-6}|x^2+2x-3|\,dx$.
= 4
~ Continuity gives $b$. Then split the integral where the quadratic changes sign.
> Put $x=\dfrac\pi2+h$: $\dfrac{b(1-\cos h)}{4h^2}\to\dfrac b8$. So $\dfrac b8=\dfrac13$, $b=\dfrac83$ and the upper limit is $2$.
> $x^2+2x-3=(x+3)(x-1)$ is negative on $(0,1)$ and positive on $(1,2)$.
> $\displaystyle\int_0^1(3-2x-x^2)dx=\frac53$ and $\displaystyle\int_1^2(x^2+2x-3)dx=\frac73$.
> Sum: $4$.
! Integrating without the modulus gives $\dfrac23$.
@ m36-20|Conic sections
For a positive, strictly decreasing $f$, the ellipse $\dfrac{x^2}{f(a^2+7a+3)}+\dfrac{y^2}{f(3a+15)}=1$ has its major axis along the $y$-axis. The set of values of $a$ is $\mathbb R-[\alpha,\beta]$. Find $\alpha^2+\beta^2$.
= 40
~ A major axis along $y$ means the denominator of $y^2$ is larger. A decreasing function reverses the inequality.
> $f(3a+15)>f(a^2+7a+3)$ gives $3a+15<a^2+7a+3$.
> $a^2+4a-12>0$, so $(a+6)(a-2)>0$.
> $a<-6$ or $a>2$. The excluded interval is $[-6,2]$.
> $\alpha^2+\beta^2=36+4=40$.
! Forgetting to reverse the inequality gives the inside of the interval.
@ m36-21|Logarithms
Find the sum of the squares of all real solutions of $\log_{(x+1)}(2x^2+5x+3)=4-\log_{(2x+3)}(x^2+2x+1)$.
= 2
~ Factorise both arguments and use one variable for the repeated logarithm.
> $2x^2+5x+3=(2x+3)(x+1)$ and $x^2+2x+1=(x+1)^2$.
> Let $t=\log_{(x+1)}(2x+3)$. The equation becomes $1+t=4-\dfrac2t$, so $t^2-3t+2=0$.
> $t=1$: $2x+3=x+1$ gives $x=-2$, which makes the base negative. Rejected.
> $t=2$: $2x+3=(x+1)^2$ gives $x^2=2$. Only $x=\sqrt2$ keeps $x+1>0$.
> The sum of squares is $2$.
! $x=-\sqrt2$ must be rejected. Counting it gives 4.
@ m36-22|Definite integration
If $\displaystyle\int_{\pi/6}^{\pi/4}\left(\cot\left(x-\frac\pi3\right)\cot\left(x+\frac\pi3\right)+1\right)dx=\alpha\ln(\sqrt3-1)$, find $9\alpha^2$.
= 12
~ Use $\cot(B-A)=\dfrac{\cot A\cot B+1}{\cot A-\cot B}$ to turn the product into a difference.
> With $A=x-\dfrac\pi3$ and $B=x+\dfrac\pi3$, $B-A=\dfrac{2\pi}3$ and $\cot\dfrac{2\pi}3=-\dfrac1{\sqrt3}$.
> The integral is $-\dfrac1{\sqrt3}\left[\ln\left|\dfrac{\sin(x-\pi/3)}{\sin(x+\pi/3)}\right|\right]_{\pi/6}^{\pi/4}$.
> Upper value: $\dfrac{\sin15^\circ}{\sin75^\circ}=2-\sqrt3$. Lower value: $\dfrac12$.
> Ratio: $4-2\sqrt3=(\sqrt3-1)^2$. So the integral is $-\dfrac2{\sqrt3}\ln(\sqrt3-1)$.
> $9\alpha^2=9\cdot\dfrac43=12$.
! Recognising $4-2\sqrt3$ as a perfect square is the last step that people miss.
@ m36-24|Circles
A chord AB of $x^2+y^2-6x-8y-11=0$ subtends a right angle at the origin. The foot of the perpendicular from the origin to AB moves on $x^2+y^2-\alpha x-\beta y-\gamma=0$. Find $\alpha+\beta+2\gamma$.
= 18
~ Make the circle's equation homogeneous using the chord. This gives the pair of lines OA and OB.
> If the foot is $(h,k)$ and $p=h^2+k^2$, the chord is $hx+ky=p$.
> Homogenise: $x^2+y^2-(6x+8y)\dfrac{hx+ky}p-11\dfrac{(hx+ky)^2}{p^2}=0$.
> Perpendicular lines need the coefficients of $x^2$ and $y^2$ to add to zero: $2-\dfrac{6h+8k}p-\dfrac{11}p=0$.
> $2(h^2+k^2)-6h-8k-11=0$, so $\alpha=3,\ \beta=4,\ \gamma=\dfrac{11}2$.
> $3+4+11=18$.
! Divide by 2 before comparing, because the given form has $x^2+y^2$ with coefficient 1.
@ m36-25|Functions
A polynomial $f$ satisfies, for $x>0$, $\log_2f(x)=\log_2\!\left(2+\dfrac23+\dfrac29+\cdots\right)\cdot\log_3\!\left(1+\dfrac{f(x)}{f(1/x)}\right)$. If $f(6)=37$, find $\displaystyle\sum_{n=1}^{10}f(n)$.
= 395
~ Simplify the logarithms and you reach a well-known functional equation.
> The infinite GP is $\dfrac2{1-\frac13}=3$. Then $\log_23\cdot\log_3(\cdot)=\log_2(\cdot)$.
> So $f(x)=1+\dfrac{f(x)}{f(1/x)}$, that is $f(x)f(1/x)=f(x)+f(1/x)$.
> The polynomial solutions are $f(x)=1\pm x^n$. From $f(6)=37$, $f(x)=1+x^2$.
> $\displaystyle\sum_{n=1}^{10}(1+n^2)=10+385=395$.
! Learn that equation by sight. It appears in many different disguises.
@ p42-1|Units and dimensions
If current $I$, kinetic energy $K$ and charge $Q$ are taken as fundamental, the dimensions of power are:
- $[KIQ^{-1}]$
- $[KI^{-1}Q]$
- $[KQI]$
- $[K^{-1}IQ]$
= 1
~ Power is energy divided by time, so you only need time in terms of $I$ and $Q$.
> $Q=It$, so $t=\dfrac QI$.
> $P=\dfrac Kt=\dfrac{KI}Q$.
! No need to go through $M$, $L$ and $T$. Look for defining relations first.
@ p42-2|Motion in a straight line
Trucks A and B approach each other at $16$ m/s and $20$ m/s. When $200$ m apart both brake, at $2$ m/s² and $4$ m/s² respectively. How many metres apart are they when both have stopped?
= 86
~ Each truck's stopping distance is $\dfrac{u^2}{2a}$.
> A: $\dfrac{256}4=64$ m. B: $\dfrac{400}8=50$ m.
> Gap left: $200-64-50=86$ m.
! Relative velocity does not work neatly here, because the trucks stop at different times.
@ p42-3|Conservation of momentum
A $1$ kg gun fires a $10$ g bullet at $100$ m/s. Find the recoil speed of the gun in m/s.
= 1
~ Total momentum is zero before firing, so it stays zero.
> $0.01\times100=1\times v$.
> $v=1$ m/s.
! Convert grams to kilograms before equating.
@ p42-4|Circular motion
A $0.5$ kg mass is tied to a light spring of natural length $1$ m and constant $800$ N/m. It moves in a horizontal circle at $20$ rad/s. The extension of the spring is:
- $\dfrac13$ m
- $\dfrac14$ m
- $\dfrac12$ m
- $\dfrac15$ m
= 1
~ The spring force supplies the centripetal force, and the radius is the stretched length.
> $kx=m\omega^2(\ell+x)$.
> $800x=0.5\times400(1+x)=200+200x$.
> $600x=200$, so $x=\dfrac13$ m.
! Using $1$ m as the radius gives $\frac14$ m, which is offered as an option.
@ p42-5|Gravitation
A planet takes $8$ years to go round the Sun. The Earth is $1.5\times10^{11}$ m from the Sun. The planet's distance from the Sun is:
- $3\times10^{11}$ m
- $6\times10^{11}$ m
- $12\times10^{11}$ m
- $4.5\times10^{11}$ m
= 2
~ Kepler's third law: $T^2\propto r^3$.
> $\dfrac r{r_E}=8^{2/3}=4$.
> $r=4\times1.5\times10^{11}=6\times10^{11}$ m.
! The power is $\frac23$, not $\frac32$.
@ p42-7|Kinetic theory
At a certain temperature the r.m.s. speed of oxygen molecules is $\sqrt{56}$ m/s. Find the r.m.s. speed of nitrogen molecules at the same temperature, in m/s.
= 8
~ At one temperature $v_{rms}\propto\dfrac1{\sqrt M}$.
> $\dfrac{v_{N_2}}{v_{O_2}}=\sqrt{\dfrac{32}{28}}$.
> $v_{N_2}=\sqrt{56\times\dfrac{32}{28}}=\sqrt{64}=8$ m/s.
! Use molecular masses 32 and 28, not atomic masses.
@ p42-8|Oscillations
A simple pendulum has period $T_0$ in a stationary lift. The lift accelerates upward at $2.5$ m/s². With $g=10$ m/s², the new period is:
- $\dfrac2{\sqrt5}T_0$
- $\dfrac{\sqrt5}2T_0$
- $\dfrac45T_0$
- $\dfrac2{\sqrt3}T_0$
= 1
~ Inside an upward-accelerating lift the effective gravity is $g+a$.
> $g_{\text{eff}}=12.5$ m/s².
> $T=T_0\sqrt{\dfrac{10}{12.5}}=T_0\sqrt{\dfrac45}=\dfrac2{\sqrt5}T_0$.
! The period must fall when gravity seems stronger. That rules out every factor above 1.
@ p42-9|Electrostatics
A charge $q$ is spread evenly along a rod of length $L$, which is bent into a semicircle. The field at the centre is:
- $\dfrac q{2\varepsilon_0L^2}$
- $\dfrac q{4\varepsilon_0L^2}$
- $\dfrac q{2\pi\varepsilon_0L^2}$
- $\dfrac{q}{\varepsilon_0L^2}$
= 1
~ The field at the centre of a uniform semicircle is $\dfrac{2k\lambda}R$.
> $\pi R=L$, so $R=\dfrac L\pi$ and $\lambda=\dfrac qL$.
> $E=\dfrac2{4\pi\varepsilon_0}\cdot\dfrac qL\cdot\dfrac\pi L=\dfrac q{2\varepsilon_0L^2}$.
! $R$ is not $L/2\pi$. That is for a full circle.
@ p42-11|Alternating current
An AC circuit has $V=250\sin(100t)$ V and $I=10\sin\left(100t+\dfrac\pi3\right)$ A. Find the average power in watts.
= 625
~ $P=\tfrac12V_0I_0\cos\phi$.
> $P=\tfrac12\times250\times10\times\cos60^\circ$.
> $=1250\times0.5=625$ W.
! The numbers in front of the sines are peak values, so the factor $\frac12$ is needed.
@ p42-12|Electromagnetic waves
An EM wave in free space has electric field amplitude $900$ N/C. Its magnetic field amplitude is:
- $3\times10^{-6}$ T
- $2.7\times10^{11}$ T
- $3\times10^{-8}$ T
- $9\times10^{-6}$ T
= 1
~ In vacuum $E_0=cB_0$.
> $B_0=\dfrac{900}{3\times10^8}=3\times10^{-6}$ T.
! $B_0$ is always far smaller in number than $E_0$ in SI units.
@ p42-13|Wave optics
Unpolarised light of intensity $I_0$ passes through a polaroid and then through a second one whose axis is at $60^\circ$ to the first. The final intensity is:
- $\dfrac{I_0}2$
- $\dfrac{I_0}4$
- $\dfrac{I_0}8$
- $\dfrac{3I_0}8$
= 3
~ The first polaroid halves unpolarised light. The second follows Malus' law.
> After the first: $\dfrac{I_0}2$.
> After the second: $\dfrac{I_0}2\cos^260^\circ=\dfrac{I_0}8$.
! Forgetting the first halving gives $\dfrac{I_0}4$.
@ p42-14|Moving charges and magnetism
A wire $8$ m long is bent into a circle and carries $0.5$ A. The size of its magnetic moment is:
- $\dfrac8\pi$ A m²
- $\dfrac4\pi$ A m²
- $\dfrac{16}\pi$ A m²
- $8\pi$ A m²
= 1
~ $m=IA$. Find the radius from the length of the wire.
> $2\pi r=8$, so $r=\dfrac4\pi$ and $A=\pi r^2=\dfrac{16}\pi$ m².
> $m=0.5\times\dfrac{16}\pi=\dfrac8\pi$ A m².
! $\dfrac{16}\pi$ is the area, offered as a distractor.
@ p42-18|Dual nature of matter
Find the de Broglie wavelength, in picometres, of an electron accelerated from rest through $15056$ V. Ignore relativity.
= 10
~ Use $\lambda=\dfrac{12.27}{\sqrt V}$ Å.
> $\sqrt{15056}\approx122.7$.
> $\lambda=\dfrac{12.27}{122.7}=0.1$ Å $=10$ pm.
! $1$ Å is $100$ pm.
@ p42-20|Ray optics
Four transparent liquids that do not mix lie in layers of depth $10$, $20$, $30$ and $40$ cm, with refractive indices $1$, $2$, $3$ and $4$ respectively. Find the apparent depth in cm of a coin at the bottom, seen from directly above.
= 40
~ For normal viewing, each layer contributes $\dfrac{\text{depth}}{\text{index}}$.
> $\dfrac{10}1+\dfrac{20}2+\dfrac{30}3+\dfrac{40}4=10+10+10+10$.
> $=40$ cm.
! Add the apparent depths. Averaging the indices does not work.
@ p42-21|Alternating current
A source $V=200\sin(2000t)$ V drives a series circuit with $L=10$ mH, $C=25\,\mu$F and $R=100\,\Omega$. Find the impedance in ohms.
= 100
~ Compare $X_L$ and $X_C$ first, in case the circuit is at resonance.
> $X_L=2000\times0.01=20\,\Omega$.
> $X_C=\dfrac1{2000\times25\times10^{-6}}=20\,\Omega$.
> They cancel, so $Z=R=100\,\Omega$.
! $2000$ is $\omega$, not the frequency. Do not multiply it by $2\pi$.
@ p42-22|Current electricity
A cell sends current through $4\,\Omega$ and then through $16\,\Omega$ for equal times. The heat produced is the same. Find the cell's internal resistance in ohms.
= 8
~ Equal heat means equal power: $\left(\dfrac E{R+r}\right)^2R$ is the same for both.
> $\dfrac{\sqrt4}{4+r}=\dfrac{\sqrt{16}}{16+r}$.
> $2(16+r)=4(4+r)$, so $r=8\,\Omega$.
! Result worth remembering: $r=\sqrt{R_1R_2}$.
@ p42-24|Oscillations
A particle in SHM has speed $20$ cm/s at the centre and acceleration $25$ cm/s² at an extreme. Find the amplitude in cm.
= 16
~ $v_{\max}=\omega A$ and $a_{\max}=\omega^2A$.
> $\dfrac{v_{\max}^2}{a_{\max}}=A$.
> $A=\dfrac{400}{25}=16$ cm.
! Dividing $a$ by $v$ gives $\omega$, not the amplitude.
@ p42-25|Mechanical properties of fluids
A water drop of radius $1$ cm breaks into $8$ equal drops. With surface tension $0.075$ N/m and $\pi=3.14$, the gain in surface energy is $x\times10^{-7}$ J. Find $x$.
= 942
~ Energy gained is $T$ times the increase in area.
> Volume conservation gives $r=\dfrac R2$.
> New area: $8\times4\pi\dfrac{R^2}4=8\pi R^2$. Increase: $4\pi R^2$.
> $\Delta E=0.075\times4\times3.14\times10^{-4}=942\times10^{-7}$ J.
! In general the area grows by the factor $n^{1/3}$, which is 2 here.
@ p42-26|Rotational motion
A $10$ kg flywheel has all its mass on the rim, at radius $50$ cm, and spins at $360$ rpm. A constant torque of $x\pi$ N m stops it in $6$ rotations. Find $x$.
= 15
~ Work done by the torque equals the rotational energy lost.
> $I=MR^2=10\times0.25=2.5$ kg m². $\omega=360\times\dfrac{2\pi}{60}=12\pi$ rad/s.
> $\tfrac12I\omega^2=\tfrac12(2.5)(144\pi^2)=180\pi^2$ J.
> Angle turned: $12\pi$ rad. $\tau=\dfrac{180\pi^2}{12\pi}=15\pi$ N m.
! Mass on the rim means $I=MR^2$, not $\frac12MR^2$.
@ p42-27|Conservation of momentum
A body moving at $20$ m/s splits into two parts with masses in the ratio $1:2$. The smaller part moves at $30$ m/s in the same direction. The fractional change in kinetic energy is $\dfrac1x$. Find $x$.
= 8
~ Momentum gives the second speed. Then compare kinetic energies.
> Masses $m$ and $2m$: $3m(20)=m(30)+2mv$, so $v=15$ m/s.
> Before: $\tfrac12(3m)(400)=600m$. After: $450m+225m=675m$.
> Change: $\dfrac{75}{600}=\dfrac18$, so $x=8$.
! Kinetic energy rises here because the split releases internal energy. Momentum is still conserved.
@ p42-28|Motion in a plane
Two balls are thrown at the same speed, at $15^\circ$ and $45^\circ$ to the horizontal. Their ranges differ by $80$ m. With $g=10$ m/s², find the speed in m/s.
= 40
~ $R=\dfrac{u^2\sin2\theta}g$.
> $\dfrac{u^2}{10}(\sin90^\circ-\sin30^\circ)=80$.
> $\dfrac{u^2}{20}=80$, so $u=40$ m/s.
! Double the angles before taking the sine.
@ c42-1|Atomic structure
An electron's kinetic energy is made $9$ times as large. Its de Broglie wavelength becomes:
- $\dfrac13$ of the original
- $3$ times the original
- $\dfrac19$ of the original
- $9$ times the original
= 1
~ $\lambda=\dfrac h{\sqrt{2mK}}$, so $\lambda\propto\dfrac1{\sqrt K}$.
> $\dfrac{\lambda'}\lambda=\dfrac1{\sqrt9}=\dfrac13$.
! The energy is under a square root.
@ c42-5|Electrochemistry
Standard reduction potentials are: $\mathrm{Al^{3+}/Al}$ $-1.66$ V, $\mathrm{Sc^{3+}/Sc}$ $-2.08$ V, $\mathrm{Fe^{3+}/Fe^{2+}}$ $+0.77$ V, $\mathrm{Hg_2^{2+}/Hg}$ $+0.79$ V. The decreasing order of oxidising power is:
- $\mathrm{Hg_2^{2+}>Fe^{3+}>Al^{3+}>Sc^{3+}}$
- $\mathrm{Sc^{3+}>Al^{3+}>Fe^{3+}>Hg_2^{2+}}$
- $\mathrm{Fe^{3+}>Hg_2^{2+}>Al^{3+}>Sc^{3+}}$
- $\mathrm{Hg_2^{2+}>Fe^{3+}>Sc^{3+}>Al^{3+}}$
= 1
~ A strong oxidising agent is easily reduced, so it has a high reduction potential.
> Arrange from highest to lowest: $0.79>0.77>-1.66>-2.08$.
> The order follows: $\mathrm{Hg_2^{2+}>Fe^{3+}>Al^{3+}>Sc^{3+}}$.
! The reverse order is the order of the metals' reducing power.
@ c42-6|Coordination compounds
The numbers of $t_{2g}$ electrons in low-spin and high-spin octahedral complexes of $\mathrm{Co^{3+}}$ are respectively:
- 6 and 4
- 6 and 3
- 5 and 4
- 4 and 6
= 1
~ $\mathrm{Co^{3+}}$ is $3d^6$. Fill the levels with and without early pairing.
> Low spin: all six pair up in $t_{2g}$, giving $t_{2g}^6e_g^0$.
> High spin: one electron goes into each of the five orbitals, then the sixth pairs in $t_{2g}$: $t_{2g}^4e_g^2$.
! In high spin the sixth electron goes into the lower set, so it is 4, not 3.
@ c42-7|Organic purification
Glycerol is separated from spent lye in the soap industry by:
- simple distillation
- fractional distillation
- steam distillation
- distillation under reduced pressure
= 4
~ Glycerol decomposes near its normal boiling point (290 °C), so it must be boiled at a lower temperature.
> A liquid boils when its vapour pressure equals the outside pressure. Reducing the pressure lowers the boiling point.
> At low pressure glycerol distils at about 180 °C without decomposing.
! Steam distillation needs a liquid that does not mix with water. Glycerol mixes completely.
@ c42-14|Coordination compounds
The oxidation state of iron in $[\mathrm{Fe(H_2O)_5NO}]\mathrm{SO_4}$ is:
- $+1$
- $+2$
- $+3$
- $0$
= 1
~ In the brown-ring complex NO is taken as $\mathrm{NO^+}$.
> The complex ion has charge $+2$, balancing $\mathrm{SO_4^{2-}}$.
> $x+0+1=2$, so $x=+1$.
! Treating NO as neutral gives $+2$. This complex is the standard exception.
@ c42-15|Solutions
A $4$ molal NaOH solution has density $1.160$ g/mL. Find its molarity. (Molar mass of NaOH $=40$)
= 4
~ Take $1000$ g of water, then find the volume of the whole solution.
> $4$ mol NaOH has mass $160$ g, so the solution has mass $1160$ g.
> Volume $=\dfrac{1160}{1.160}=1000$ mL $=1$ L.
> Molarity $=4$ M.
! Molality uses the mass of the solvent. Density applies to the whole solution.
@ c42-16|Chemical bonding
How many of $\mathrm{O_2}$, $\mathrm{O_2^+}$, $\mathrm{N_2^{2-}}$, $\mathrm{C_2}$ and $\mathrm{B_2}$ have bond order $2$?
= 3
~ Start from 14 electrons, where the bond order is 3. It changes by 0.5 for each electron.
> $\mathrm{O_2}$ and $\mathrm{N_2^{2-}}$ have 16 electrons, so bond order $2$.
> $\mathrm{O_2^+}$ has 15, so $2.5$. $\mathrm{C_2}$ has 12, so $2$. $\mathrm{B_2}$ has 10, so $1$.
> The count is $3$: $\mathrm{O_2}$, $\mathrm{N_2^{2-}}$ and $\mathrm{C_2}$.
! Below 14 electrons the bond order falls as electrons are removed.
@ c42-17|Solutions
$31$ g of ethylene glycol ($M=62$) is dissolved in $500$ g of water. With $K_f=1.86$ K kg/mol, find the freezing point in kelvin, to the nearest integer. (Water freezes at $273$ K)
= 271
~ $\Delta T_f=K_fm$ for a non-electrolyte.
> Moles: $\dfrac{31}{62}=0.5$. Molality: $\dfrac{0.5}{0.5}=1$.
> $\Delta T_f=1.86$ K, so the freezing point is $271.14\approx271$ K.
! The answer is the freezing point, not the depression.
@ c42-18|Equilibrium
$50$ mL of $0.1$ M acetic acid is titrated with $0.1$ M NaOH. The pH after adding $10$ mL of NaOH is $x\times10^{-1}$. Find $x$. ($pK_a=4.8$, $\log2=0.3$)
= 42
~ Before the end point the mixture is a buffer, so use Henderson's equation.
> Acid: $5$ mmol. NaOH: $1$ mmol. So $1$ mmol of salt forms and $4$ mmol of acid remains.
> $\mathrm{pH}=4.8+\log\dfrac14=4.8-0.6=4.2$.
> $4.2=42\times10^{-1}$.
! The acid left is $5-1=4$ mmol, not $5$.
@ c42-21|Chemical bonding
Find the ratio of the number of $sp^3d$ hybridised species to $sp^3$ hybridised species among $\mathrm{XeO_3}$, $\mathrm{BF_4^-}$, $\mathrm{I_3^-}$, $\mathrm{SF_6}$ and $\mathrm{PCl_5}$.
= 1
~ Count sigma bonds and lone pairs on the central atom.
> $\mathrm{XeO_3}$: $3+1=4$, $sp^3$. $\mathrm{BF_4^-}$: $4$, $sp^3$.
> $\mathrm{I_3^-}$: $2+3=5$, $sp^3d$. $\mathrm{PCl_5}$: $5$, $sp^3d$. $\mathrm{SF_6}$: $6$, $sp^3d^2$.
> Ratio $=\dfrac22=1$.
! $\mathrm{I_3^-}$ is linear but not $sp$. It has three lone pairs around the middle.
@ c42-22|d- and f-block elements
How many of these aqueous ions are both coloured and paramagnetic? $\mathrm{Ti^{3+}}$, $\mathrm{Co^{2+}}$, $\mathrm{Ni^{2+}}$, $\mathrm{Cu^{2+}}$, $\mathrm{Cu^+}$, $\mathrm{Ti^{4+}}$, $\mathrm{Zn^{2+}}$, $\mathrm{Sc^{3+}}$
= 4
~ Both properties need a partly filled $d$ subshell.
> $\mathrm{Ti^{3+}}$ $d^1$, $\mathrm{Co^{2+}}$ $d^7$, $\mathrm{Ni^{2+}}$ $d^8$ and $\mathrm{Cu^{2+}}$ $d^9$ qualify.
> $\mathrm{Ti^{4+}}$ and $\mathrm{Sc^{3+}}$ are $d^0$. $\mathrm{Cu^+}$ and $\mathrm{Zn^{2+}}$ are $d^{10}$.
> The count is $4$.
! Remove the $4s$ electrons first when forming the ions.
@ m42-3|Matrices and determinants
The system $\lambda x+y-z=-1$, $x-y-3z=2$, $-x+y+z=\mu$ has infinitely many solutions. The line through $(\lambda+2\mu,\,2\lambda+\mu)$ and $(1,\,\lambda\mu)$ is:
- $2x-2y+1=0$
- $2x+2y+1=0$
- $x-y+1=0$
- $2x-2y-1=0$
= 1
~ Infinitely many solutions needs a zero determinant and consistent equations.
> The determinant is $2\lambda+2$, so $\lambda=-1$.
> The first equation is now $x-y=1-z$. Put it in the second: $1-4z=2$, so $z=-\dfrac14$.
> The third gives $\mu=-(x-y)+z=2z-1=-\dfrac32$.
> Points: $\left(-4,-\dfrac72\right)$ and $\left(1,\dfrac32\right)$. The slope is $1$, so $y=x+\dfrac12$.
! A zero determinant alone is not enough. Without the right $\mu$ there is no solution.
@ m42-4|Permutations and combinations
Find the sum of all $n\in\mathbb N$ for which $^{n-1}C_4-{}^{n-1}C_3-\dfrac54\,{}^{n-2}P_2<0$.
= 45
~ Divide by the common factor $(n-2)(n-3)$ to get a quadratic.
> $\dfrac{(n-1)(n-4)}{24}-\dfrac{n-1}6-\dfrac54<0$.
> Multiply by $24$: $n^2-9n-22<0$, so $(n-11)(n+2)<0$ and $n<11$.
> $^{n-1}C_4$ needs $n\ge5$. So $n=5,6,\dots,10$.
> The sum is $45$.
! Check where the combinations are defined. Starting from $n=1$ adds 10 too much.
@ m42-5|Sequences and series
For $|\alpha|\ge1$, the numbers $5^{4-2\alpha},\,63,\,5^{2\alpha-1}$ are consecutive terms of an AP with common difference $d$. $S_n$ is the sum of $n$ terms of an AP with first term $\alpha^2$ and common difference $d$. If $S_{30}-S_{15}=30k$, find $k$.
= 684
~ Substitute $u=5^{2\alpha}$ in the condition for an AP.
> $\dfrac{625}u+\dfrac u5=126$, so $u^2-630u+3125=0$ and $u=625$ or $5$.
> $u=5$ gives $\alpha=\dfrac12$, which is not allowed. So $\alpha=2$. The terms are $1,63,125$ and $d=62$.
> $S_{30}-S_{15}$ is the sum of terms 16 to 30: $15(4)+62(15+16+\cdots+29)=60+62(330)=20520$.
> $k=\dfrac{20520}{30}=684$.
! The condition $|\alpha|\ge1$ is there to reject a root.
@ m42-8|Definite integration
Let $A_k=\displaystyle\int_{k\pi}^{(k+1)\pi}e^{-x}\sin x\,dx$ for $k=0,1,\dots,20$. Then $\displaystyle\sum_{k=0}^{20}|A_k|$ equals:
- $\dfrac{(1+e^{-\pi})(1-e^{-21\pi})}{2(1-e^{-\pi})}$
- $\dfrac{(1+e^{-\pi})(1-e^{-20\pi})}{2(1-e^{-\pi})}$
- $\dfrac{1-e^{-21\pi}}2$
- $\dfrac{(1+e^{-\pi})(1-e^{-21\pi})}{1-e^{-\pi}}$
= 1
~ Shifting by $\pi$ changes the sign of sine and multiplies by $e^{-\pi}$. So $|A_k|$ is a GP.
> An antiderivative is $-\dfrac{e^{-x}}2(\sin x+\cos x)$, so $A_0=\dfrac{1+e^{-\pi}}2$.
> $|A_k|=e^{-k\pi}A_0$.
> Sum of $21$ terms: $A_0\dfrac{1-e^{-21\pi}}{1-e^{-\pi}}$.
! $k$ runs from 0 to 20, which is 21 terms.
@ m42-9|Differential equations
Let $x\,dy+\left(x\tan\dfrac yx-y\right)dx=0$ for $x>0$, with $y(1)=\dfrac\pi2$. Then $y(\sqrt2)$ can be:
- $\dfrac\pi{2\sqrt2}$
- $\dfrac\pi4$
- $\dfrac\pi{\sqrt2}$
- $\dfrac\pi2$
= 1
~ It is homogeneous, so put $y=vx$.
> $x\dfrac{dv}{dx}=-\tan v$, so $\cot v\,dv=-\dfrac{dx}x$.
> Integrate: $x\sin\dfrac yx=C$. The condition gives $C=\sin\dfrac\pi2=1$.
> At $x=\sqrt2$: $\sin\dfrac y{\sqrt2}=\dfrac1{\sqrt2}$, so $\dfrac y{\sqrt2}=\dfrac\pi4$ and $y=\dfrac{\pi}{2\sqrt2}$.
! Multiply back by $\sqrt2$. Stopping at $\dfrac\pi4$ gives $v$, not $y$.
@ m42-11|Conic sections
The hyperbola $\dfrac{x^2}{a^2}-\dfrac{y^2}{12}=1$ ($a>0$) has the same foci as $\dfrac{x^2}{25}+\dfrac{y^2}9=1$. Another hyperbola has foci $(0,\pm\sqrt{10})$ and passes through $(a,a+1)$. Its eccentricity is:
- $\sqrt2$
- $\dfrac{\sqrt5}2$
- $\sqrt3$
- $2$
= 1
~ Find $a$ from the shared foci, then fit the second hyperbola.
> Ellipse: $c^2=16$. So $a^2+12=16$ and $a=2$. The point is $(2,3)$.
> Let the second be $\dfrac{y^2}A-\dfrac{x^2}{10-A}=1$. Then $\dfrac9A-\dfrac4{10-A}=1$ gives $A^2-23A+90=0$.
> $A=5$ or $18$. Only $5<10$ works, so $e=\sqrt{\dfrac{10}5}=\sqrt2$.
! Foci on the $y$-axis mean the $y^2$ term is the positive one.
@ m42-13|Quadratic equations
Find the number of real solutions of $|x^2+3x+2|+|x+5|-2=0$.
= 0
~ Both terms are non-negative, so each must be at most 2. See where that is possible.
> $|x+5|\le2$ needs $-7\le x\le-3$.
> On that interval $x^2+3x+2=(x+1)(x+2)\ge2$, with equality at $x=-3$.
> So you would need $|x+5|=0$ there, but at $x=-3$ it is $2$. There is no solution.
! Bounding each term is much quicker than splitting into four cases.
@ m42-15|Application of derivatives
For how many integers $b$ does $2x^3-3x^2-12x+b=0$ have three distinct real roots?
= 26
~ A cubic has three distinct real roots when its two turning values have opposite signs.
> $f'(x)=6(x-2)(x+1)$, so the turning points are $x=-1$ and $x=2$.
> $f(-1)=b+7>0$ and $f(2)=b-20<0$.
> $-7<b<20$ gives $b=-6,\dots,19$, which is $26$ integers.
! The ends are excluded, because they give a repeated root.
@ m42-18|Coordinate geometry
Let $A(0,a+2)$, $B(0,a)$, $C(-2,0)$ and $D(2,0)$ with $a$ varying. Lines AD and BC meet at P. The tangent to the locus of P at the point $(4,\gamma)$ is $\dfrac x\alpha+\dfrac y\beta=1$. Find $\alpha(\beta-\gamma)$.
= 4
~ Eliminate $a$ from the two lines to get the locus.
> AD: $\dfrac x2+\dfrac y{a+2}=1$. BC: $-\dfrac x2+\dfrac ya=1$, so $a=\dfrac{2y}{2+x}$.
> Substituting gives $x^2+2xy=4$.
> At $x=4$, $\gamma=-\dfrac32$. Differentiating, $2x+2y+2xy'=0$ gives $y'=-\dfrac58$.
> Tangent: $y=-\dfrac58x+1$, so $\beta=1$ and $\alpha=\dfrac85$.
> $\alpha(\beta-\gamma)=\dfrac85\cdot\dfrac52=4$.
! $\alpha$ and $\beta$ are the intercepts of the tangent, so put the line in that form before reading them.
@ m42-20|Vectors
OABC is a parallelogram with O the origin, $A(2,4,-5)$ and $C(b,2,3)$. $P(a,a,a)$ and $Q(9-a^2,3,a-1)$ with $a\in\mathbb N$. OQ makes acute angles with all three axes, and the projection of OP on OB is $2$. Find $OB^2+AC^2$.
= 118
~ Acute angles mean positive components. For the final step use the parallelogram law.
> $9-a^2>0$ and $a-1>0$ give $a=2$.
> $B=A+C=(2+b,6,-2)$. Projection: $\dfrac{2(b+6)}{\sqrt{(b+2)^2+40}}=2$.
> Squaring: $b^2+12b+36=b^2+4b+44$, so $b=1$.
> $OB^2+AC^2=2(OA^2+OC^2)=2(45+14)=118$.
! In OABC the diagonals are OB and AC, so $\vec{OB}=\vec{OA}+\vec{OC}$.
@ m42-21|Probability
A random variable $X$ takes the values $1,2,3,\dots$ with $P(X=i)=\dfrac1{2^i}$. Find the variance of $X$.
= 2
~ This is the number of tosses of a fair coin until the first head: a geometric distribution with $p=\dfrac12$.
> $E(X)=\dfrac1p=2$.
> $\mathrm{Var}(X)=\dfrac{1-p}{p^2}=\dfrac{1/2}{1/4}=2$.
! If you forget the formula, use $\sum\dfrac{i^2}{2^i}=6$, which gives $6-4=2$.
@ p43-1|Mechanical properties of solids
A wire of length $L$ and radius $r$ stretches by $l$ under a force $f$. A wire of the same material with length $2L$ and radius $2r$ is pulled with force $2f$. Its extension is:
- $l$
- $2l$
- $\dfrac l2$
- $4l$
= 1
~ $l=\dfrac{fL}{\pi r^2Y}$.
> Force and length each double the extension: a factor of $4$.
> Area is four times as large: a factor of $\dfrac14$.
> The extension is unchanged.
! Radius enters as a square.
@ p43-2|Motion in a straight line
A particle's position is $x=(5t^2-4t+5)$ m. Find its speed at $t=2$ s in m/s.
= 16
~ Differentiate position to get velocity.
> $v=10t-4$.
> At $t=2$: $v=16$ m/s.
! Do not divide $x$ by $t$. That is not the instantaneous velocity.
@ p43-5|Dual nature of matter
An electron's kinetic energy falls from $E$ to $\dfrac E4$. Its de Broglie wavelength changes from $\lambda$ to:
- $2\lambda$
- $4\lambda$
- $\dfrac\lambda2$
- $\sqrt2\lambda$
= 1
~ $\lambda\propto\dfrac1{\sqrt K}$.
> $\lambda'=\lambda\sqrt{\dfrac E{E/4}}=2\lambda$.
! Less energy means less momentum, so the wavelength must grow.
@ p43-7|Gravitation
Two particles, each of mass $m$, move round a circle of radius $a$ under their mutual gravitation. The angular speed of each is:
- $\dfrac12\sqrt{\dfrac{Gm}{a^3}}$
- $\sqrt{\dfrac{Gm}{a^3}}$
- $\sqrt{\dfrac{Gm}{2a^3}}$
- $\dfrac14\sqrt{\dfrac{Gm}{a^3}}$
= 1
~ They stay at opposite ends of a diameter. The force uses the separation, and the circular motion uses the radius.
> Separation: $2a$. Force: $\dfrac{Gm^2}{4a^2}$.
> $m\omega^2a=\dfrac{Gm^2}{4a^2}$, so $\omega=\dfrac12\sqrt{\dfrac{Gm}{a^3}}$.
! Using $a$ as the separation removes the factor $\frac12$.
@ p43-8|Wave optics
Light of wavelength $600$ nm falls on a single slit. The first diffraction minimum is at $30^\circ$. Find the slit width in nanometres.
= 1200
~ Minima of a single slit: $a\sin\theta=n\lambda$.
> $a=\dfrac{600}{\sin30^\circ}=1200$ nm.
! In a double slit the same form gives maxima. Here it gives minima.
@ p43-10|Gravitation
A body is released from rest at a height equal to the Earth's radius $R$ above the surface. Its speed on hitting the ground is:
- $\sqrt{gR}$
- $\sqrt{2gR}$
- $\sqrt{\dfrac{gR}2}$
- $2\sqrt{gR}$
= 1
~ The height is not small compared with $R$, so use $-\dfrac{GMm}r$ and not $mgh$.
> $\tfrac12mv^2=GMm\left(\dfrac1R-\dfrac1{2R}\right)=\dfrac{GMm}{2R}$.
> With $GM=gR^2$, $v=\sqrt{gR}$.
! $mgh$ gives $\sqrt{2gR}$, which assumes gravity stays constant.
@ p43-11|Vectors
A vector in the $xy$-plane makes $30^\circ$ with the $y$-axis. Its $y$-component is $2\sqrt3$. Find its $x$-component.
= 2
~ The angle is measured from the $y$-axis, so the tangent is $\dfrac{x}{y}$.
> $\tan30^\circ=\dfrac x{2\sqrt3}$.
> $x=2\sqrt3\times\dfrac1{\sqrt3}=2$.
! If you treat $30^\circ$ as measured from the $x$-axis you get 6.
@ p43-12|Units and dimensions
The speed of a wave on water depends on wavelength $\lambda$, gravity $g$ and density $\rho$ as $v=\lambda^ag^b\rho^c$. The values of $a,b,c$ are:
- $\dfrac12,\dfrac12,0$
- $1,1,0$
- $\dfrac12,0,\dfrac12$
- $1,-1,0$
= 1
~ Match powers of $M$, $L$ and $T$.
> Mass appears only in $\rho$, so $c=0$.
> Time: $-2b=-1$, so $b=\dfrac12$. Length: $a+b=1$, so $a=\dfrac12$.
> So $v\propto\sqrt{g\lambda}$.
! Spotting $c=0$ first removes one option at once.
@ p43-17|Kinetic theory
Hydrogen and argon gases are mixed in the mass ratio $2:1$ at $30^\circ$C. Find the ratio of the average kinetic energy per molecule of argon to that of hydrogen. (Atomic mass of argon $=39.9$)
= 1
~ The average translational kinetic energy per molecule is $\tfrac32k_BT$, which depends only on temperature.
> Both gases are at the same temperature.
> The ratio is $1$.
! The masses and the mixing ratio are there only to distract you.
@ p43-18|Electromagnetic induction
A coil of resistance $6\,\Omega$ is connected to a $12$ V battery. When the switch is opened, the current drops to zero in $1$ ms and an average emf of $20$ V is induced. Find the inductance in mH.
= 10
~ $\varepsilon=L\dfrac{\Delta I}{\Delta t}$.
> Steady current: $\dfrac{12}6=2$ A.
> $L=\dfrac{20\times10^{-3}}2=10^{-2}$ H $=10$ mH.
! In the steady state an inductor acts as a plain wire, so only the resistance limits the current.
@ p43-19|Moving charges and magnetism
An electron circles a nucleus at $6.76\times10^6$ m/s in an orbit of radius $0.52$ Å. Find the magnetic field at the nucleus in tesla, to the nearest integer.
= 40
~ A moving charge gives $B=\dfrac{\mu_0}{4\pi}\dfrac{ev}{r^2}$ at the centre of its orbit.
> $B=\dfrac{10^{-7}\times1.6\times10^{-19}\times6.76\times10^6}{(0.52\times10^{-10})^2}$.
> $(0.52)^2=0.2704$ and $\dfrac{6.76}{0.2704}=25$.
> $B=25\times1.6=40$ T.
! Look for the neat cancellation ($6.76=2.6^2$, $0.52=2.6/5$) before reaching for long multiplication.
@ p43-20|Waves and sound
A string fixed at both ends has mass $18$ g and linear density $20$ g/m. Its fundamental frequency is $50$ Hz. Find the wave speed in m/s.
= 90
~ In the fundamental mode the string is half a wavelength long.
> Length: $\dfrac{18}{20}=0.9$ m, so $\lambda=1.8$ m.
> $v=f\lambda=50\times1.8=90$ m/s.
! The string's length is not given directly. Get it from mass and density.
@ p43-23|Ray optics
A hollow equilateral prism is filled with a liquid of refractive index $\sqrt2$. Find the angle of minimum deviation in degrees.
= 30
~ $\mu=\dfrac{\sin\frac{A+\delta_m}2}{\sin\frac A2}$ with $A=60^\circ$.
> $\sin\dfrac{60^\circ+\delta_m}2=\sqrt2\times\dfrac12=\sin45^\circ$.
> $60^\circ+\delta_m=90^\circ$, so $\delta_m=30^\circ$.
! Thin parallel glass walls do not add any deviation.
@ p43-24|Work, energy and power
A force $F=5x$ N acts on a $10$ kg body along the $x$-axis. Find the work done in joules as it moves from $x=2$ m to $x=4$ m.
= 30
~ The force varies, so integrate.
> $W=\displaystyle\int_2^45x\,dx=\dfrac52(16-4)=30$ J.
! The mass is not needed.
@ p43-26|Electromagnetic induction
A $20$ cm metal rod turns at $210$ rpm about one end, and its other end touches a circular ring. A $0.2$ T field is parallel to the axis. With $\pi=\dfrac{22}7$, find the emf between the centre and the ring in mV.
= 88
~ For a rotating rod, $\varepsilon=\tfrac12B\omega\ell^2$.
> $\omega=210\times\dfrac{2\pi}{60}=7\pi=22$ rad/s.
> $\varepsilon=\tfrac12\times0.2\times22\times0.04=0.088$ V $=88$ mV.
! The factor $\frac12$ comes from the average speed along the rod.
@ p43-27|Mechanical properties of fluids
An air bubble of radius $1.0$ mm is $10$ cm below the surface of a liquid of density $1000$ kg/m³ and surface tension $0.075$ N/m. With $g=10$ m/s², by how many pascals does the pressure inside it exceed atmospheric pressure?
= 1150
~ Add the liquid's pressure at that depth to the excess due to surface tension.
> Depth: $\rho gh=1000\times10\times0.1=1000$ Pa.
> Surface tension: $\dfrac{2T}r=\dfrac{0.15}{10^{-3}}=150$ Pa.
> Total: $1150$ Pa.
! A bubble in a liquid has one surface, so use $2T/r$. A soap bubble in air needs $4T/r$.
@ p43-28|Rotational motion
A solid sphere and a solid cylinder have the same mass and radius. Their radii of gyration about their own central axes are in the ratio $2:\sqrt x$. Find $x$.
= 5
~ $I=mk^2$, so $k=\sqrt{I/m}$.
> Sphere: $k=R\sqrt{\dfrac25}$. Cylinder: $k=R\sqrt{\dfrac12}$.
> Ratio: $\sqrt{\dfrac45}=\dfrac2{\sqrt5}$, so $x=5$.
! Rolling changes nothing about the radius of gyration about the centre.
@ m43-17|Area under curves
Let $A$ be the area of the region bounded by $2y^2=3x$, $x+y=3$ and $y=0$ that lies outside the circle $(x-3)^2+y^2=2$. Find $4(\pi+4A)$.
= 42
~ Find the area without the circle, then subtract the part of the circle inside.
> The curves meet where $2y^2+3y-9=0$, so $y=\dfrac32$.
> Area: $\displaystyle\int_0^{3/2}\left(3-y-\frac{2y^2}3\right)dy=\frac92-\frac98-\frac34=\frac{21}8$.
> The circle's centre $(3,0)$ is the corner of the region. The line $x+y=3$ makes $45^\circ$ with the axis there, so $\dfrac18$ of the circle is inside: $\dfrac18\cdot2\pi=\dfrac\pi4$.
> $A=\dfrac{21}8-\dfrac\pi4$, so $4(\pi+4A)=42$.
! Check that the circle does not cross the parabola. The closest point of the parabola is about $1.98$ away, more than $\sqrt2$.
@ m43-18|Indefinite integration
Let $f(x)=\displaystyle\int\frac{dx}{(3+4x^2)\sqrt{4-3x^2}}$ with $|x|<\dfrac2{\sqrt3}$ and $f(0)=0$. If $f(1)=\dfrac1{\alpha\beta}\tan^{-1}\dfrac\alpha\beta$ with $\alpha,\beta>0$, find $\alpha^2+\beta^2$.
= 28
~ Substitute $t=\dfrac x{\sqrt{4-3x^2}}$, which clears the square root.
> Then $\dfrac{dx}{\sqrt{4-3x^2}}=\dfrac{dt}{1+3t^2}$ and $3+4x^2=\dfrac{3+25t^2}{1+3t^2}$.
> The integral becomes $\displaystyle\int\frac{dt}{3+25t^2}=\frac1{5\sqrt3}\tan^{-1}\frac{5t}{\sqrt3}$.
> At $x=1$, $t=1$. So $\alpha=5,\ \beta=\sqrt3$ and $\alpha^2+\beta^2=28$.
! The same substitution works for any $\displaystyle\int\frac{dx}{(a+bx^2)\sqrt{c+dx^2}}$.
@ m43-19|Application of derivatives
A triangle has vertices $A(2,1)$, $B(0,0)$ and $C(t,4)$ with $t\in[0,4]$. Its perimeter is greatest at $t=\alpha$ and least at $t=\beta$. Find $6\alpha+21\beta$.
= 48
~ AB is fixed, so study $AC+BC$ with C on the line $y=4$. Reflect one point in the line to find the minimum.
> Reflect $B$ in $y=4$ to get $(0,8)$. The straight line from $(0,8)$ to $(2,1)$ crosses $y=4$ at $x=\dfrac87$, so $\beta=\dfrac87$.
> The maximum is at an end. $t=0$: $4+\sqrt{13}\approx7.6$. $t=4$: $4\sqrt2+\sqrt{13}\approx9.3$. So $\alpha=4$.
> $6(4)+21\cdot\dfrac87=24+24=48$.
! Reflection avoids differentiating two square roots.
@ m43-20|Number theory
How many natural numbers $n$ with $10\le n\le100$ make $3^n-3$ a multiple of $7$?
= 15
~ Powers of 3 repeat modulo 7. Find the length of the cycle.
> $3^1,3^2,\dots$ leave $3,2,6,4,5,1$, a cycle of $6$.
> $3^n\equiv3$ needs $n=6k+1$.
> From $13$ to $97$: $\dfrac{97-13}6+1=15$ values.
! $n=7$ is below the range, so start from 13.
@ m43-21|Sets and relations
Let $A=\{1,2,3,4\}$. On $A\times A$, $(a,b)$ is related to $(c,d)$ if $2a+3b=4c+5d$. Find the number of elements in the relation.
= 6
~ List the possible values of each side and match them.
> $2a+3b$: $5,7,9,11$; $8,10,12,14$; $11,13,15,17$; $14,16,18,20$.
> $4c+5d$ up to $20$: $9,13,17$; $14,18$; $19$.
> Matches: $9,13,17$ and $18$ once each, and $14$ twice on the left. Total: $4+2=6$.
! $14$ comes from both $(4,2)$ and $(1,4)$, so it counts twice.
@ p39-1|Motion in a plane
A shell fired at a fixed speed can hit a target at range $R$ by two paths, with flight times $t_1$ and $t_2$. Then $t_1t_2$ equals:
- $\dfrac{2R}g$
- $\dfrac Rg$
- $\dfrac R{2g}$
- $\dfrac{4R}g$
= 1
~ The two launch angles are complementary.
> $t_1=\dfrac{2u\sin\theta}g,\ t_2=\dfrac{2u\cos\theta}g$.
> $t_1t_2=\dfrac{2}{g}\cdot\dfrac{u^2\sin2\theta}g=\dfrac{2R}g$.
! Keep the factor 2 from $\sin2\theta=2\sin\theta\cos\theta$.
@ p39-4|Moving charges and magnetism
A charged ring of radius $10$ cm spins at $40\pi$ rad/s about its axis. The field at its centre is $3.8\times10^{-9}$ T. With $\mu_0=4\pi\times10^{-7}$ SI units, the charge on it is about:
- $3\times10^{-5}$ C
- $4\times10^{-5}$ C
- $2\times10^{-6}$ C
- $7\times10^{-6}$ C
= 1
~ A spinning ring of charge is a current loop with $I=\dfrac{q\omega}{2\pi}$.
> $B=\dfrac{\mu_0I}{2R}=\dfrac{\mu_0q\omega}{4\pi R}$.
> $q=\dfrac{3.8\times10^{-9}\times0.1}{10^{-7}\times40\pi}\approx3\times10^{-5}$ C.
! $\dfrac{\mu_0}{4\pi}=10^{-7}$ makes the arithmetic short.
@ p39-8|Wave optics
A film of refractive index $\mu$ covers one slit in Young's experiment. The central maximum moves by exactly one fringe width. The film's thickness is:
- $\dfrac\lambda{\mu-1}$
- $\dfrac{2\lambda}{\mu-1}$
- $\dfrac\lambda{2(\mu-1)}$
- $\dfrac\lambda{2\mu-1}$
= 1
~ The film adds an optical path of $(\mu-1)t$.
> A shift of one fringe means an extra path of one wavelength.
> $(\mu-1)t=\lambda$.
! Use $(\mu-1)t$, not $\mu t$: the film replaces an equal thickness of air.
@ p39-9|Wave optics
A microscope objective has numerical aperture $1.25$. For light of wavelength $5000$ Å, the least separation it can resolve is about:
- $0.24\,\mu$m
- $0.12\,\mu$m
- $0.38\,\mu$m
- $0.48\,\mu$m
= 1
~ For a microscope, $d_{\min}=\dfrac{0.61\lambda}{\mathrm{NA}}$.
> $\dfrac{0.61\times0.5}{1.25}=0.244\,\mu$m.
! $1.22\lambda/D$ is for telescopes.
@ p39-11|Motion in a plane
A ball follows $y=2x-9x^2$ (SI units, $g=10$ m/s²). Its launch angle $\theta_0$ and speed $v_0$ are:
- $\cos^{-1}\dfrac1{\sqrt5}$, $\dfrac53$ m/s
- $\sin^{-1}\dfrac1{\sqrt5}$, $\dfrac53$ m/s
- $\cos^{-1}\dfrac2{\sqrt5}$, $\dfrac35$ m/s
- $\sin^{-1}\dfrac2{\sqrt5}$, $\dfrac35$ m/s
= 1
~ Compare with $y=x\tan\theta-\dfrac{gx^2}{2v^2\cos^2\theta}$.
> $\tan\theta_0=2$, so $\cos\theta_0=\dfrac1{\sqrt5}$.
> $\dfrac{10}{2v_0^2\cdot\frac15}=9$ gives $v_0^2=\dfrac{25}9$.
! $\cos^2\theta=\dfrac15$ sits in the denominator of a denominator.
@ p39-12|Work, energy and power
A person of mass $M$ on a swing of length $L$ has angular amplitude $\theta_0$. Standing up at the lowest point raises the centre of mass by $\ell\ (\ell\ll L)$. The work done is close to:
- $Mg\ell(1+\theta_0^2)$
- $Mg\ell$
- $Mg\ell(1-\theta_0^2)$
- $Mg\ell\left(1+\dfrac{\theta_0^2}2\right)$
= 1
~ The work raises the centre of mass and also speeds it up, because angular momentum about the pivot is conserved.
> At the lowest point $v^2=2gL(1-\cos\theta_0)\approx gL\theta_0^2$.
> $v'=\dfrac{vL}{L-\ell}$, so the kinetic energy rises by about $\tfrac12Mv^2\cdot\dfrac{2\ell}L=Mg\ell\theta_0^2$.
> Total: $Mg\ell+Mg\ell\theta_0^2$.
! $Mg\ell$ alone ignores the gain in speed.
@ p39-13|Electrostatics
A point dipole $\vec p=-p_0\hat x$ is at the origin. At distance $d$ on the $y$-axis the potential $V$ and field $\vec E$ are:
- $0,\ \dfrac{p_0\hat x}{4\pi\varepsilon_0d^3}$
- $0,\ -\dfrac{p_0\hat x}{4\pi\varepsilon_0d^3}$
- $\dfrac{p_0}{4\pi\varepsilon_0d^2},\ \dfrac{p_0\hat x}{4\pi\varepsilon_0d^3}$
- $0,\ \dfrac{p_0\hat x}{2\pi\varepsilon_0d^3}$
= 1
~ The $y$-axis is the equatorial line of this dipole.
> On it $V=0$ and $\vec E=-\dfrac{\vec p}{4\pi\varepsilon_0d^3}$.
> With $\vec p=-p_0\hat x$, the field is along $+\hat x$.
! Two minus signs combine here: one from the formula and one from $\vec p$.
@ p39-18|Electromagnetic waves
An EM wave has $\vec E=E_0\hat n\sin[\omega t+(6y-8z)]$. It travels along:
- $\dfrac{-3\hat j+4\hat k}5$
- $\dfrac{3\hat j-4\hat k}5$
- $\dfrac{4\hat j-3\hat k}5$
- $\dfrac{-4\hat j+3\hat k}5$
= 1
~ Write the phase as $\omega t-\vec k\cdot\vec r$.
> $\vec k\cdot\vec r=-6y+8z$, so $\vec k=-6\hat j+8\hat k$ with size $10$.
> The unit vector is $\dfrac{-3\hat j+4\hat k}5$.
! A plus sign before the space part means travel in the opposite direction.
@ p39-19|Thermal properties
A brass wire of radius $1$ mm and length $0.2$ m hangs at $40^\circ$C. A mass $M$ is attached, and on cooling to $20^\circ$C the wire returns to $0.2$ m. Find $M$ in kg to the nearest integer. ($\alpha=10^{-5}/^\circ$C, $Y=10^{11}$ N/m², $g=10$ m/s²)
= 6
~ The stretch due to the load equals the shrinkage due to cooling.
> $\dfrac{Mg}{AY}=\alpha\Delta T$.
> $M=\dfrac{\pi\times10^{-6}\times10^{11}\times10^{-5}\times20}{10}=2\pi\approx6.28$ kg.
! The length cancels, so it is not needed.
@ p39-22|Kinetic theory
Two moles of helium are mixed with three moles of hydrogen (rigid molecules). With $R=8.3$ J/mol K, the molar specific heat at constant volume is, in J/mol K:
- 17.4
- 21.6
- 15.7
- 19.7
= 1
~ Average $C_v$ by moles.
> He: $\tfrac32R$. Rigid $\mathrm{H_2}$: $\tfrac52R$.
> $C_v=\dfrac{2(1.5)+3(2.5)}5R=2.1R=17.4$.
! Average the heat capacities and not the values of $\gamma$.
@ p39-23|Units and dimensions
Which combination has the dimensions of electrical resistance?
- $\sqrt{\dfrac{\mu_0}{\varepsilon_0}}$
- $\sqrt{\dfrac{\varepsilon_0}{\mu_0}}$
- $\dfrac{\mu_0}{\varepsilon_0}$
- $\dfrac1{\sqrt{\mu_0\varepsilon_0}}$
= 1
~ This is the impedance of free space, about $377\,\Omega$.
> $[\mu_0]=$ H/m and $[\varepsilon_0]=$ F/m, so $\dfrac{\mu_0}{\varepsilon_0}$ has units H/F.
> $\sqrt{L/C}$ has the units of ohms, as in an LC circuit.
! $\dfrac1{\sqrt{\mu_0\varepsilon_0}}$ is the speed of light.
@ p39-24|Thermal properties
$M_1$ g of ice at $-10^\circ$C (specific heat $0.5$ cal/g°C) is mixed with $M_2$ g of water at $50^\circ$C. The result is all water at $0^\circ$C. The latent heat of ice in cal/g is:
- $\dfrac{50M_2}{M_1}-5$
- $\dfrac{50M_2}{M_1}$
- $\dfrac{5M_2}{M_1}-5$
- $\dfrac{5M_1}{M_2}-50$
= 1
~ Heat lost by the water equals heat gained by the ice.
> Ice: $M_1(0.5)(10)+M_1L=5M_1+M_1L$. Water: $50M_2$.
> $L=\dfrac{50M_2}{M_1}-5$.
! Warming the ice to $0^\circ$C comes before melting it.
@ p39-25|Conservation of momentum
A $50$ kg man and his $20$ kg son stand facing each other on a frictionless floor. They push apart so that the son moves at $0.70$ m/s relative to the man. The man's speed over the floor is:
- $0.20$ m/s
- $0.28$ m/s
- $0.47$ m/s
- $0.14$ m/s
= 1
~ Total momentum stays zero, and the relative speed is the sum of the two speeds.
> $50v_m=20v_s$ and $v_m+v_s=0.70$.
> $v_s=2.5v_m$, so $3.5v_m=0.70$ and $v_m=0.20$ m/s.
! $0.70$ m/s is not the son's speed over the floor.
@ p39-27|Atoms and nuclei
An excited $\mathrm{He^+}$ ion emits photons of $108.5$ nm and then $30.4$ nm to reach the ground state. Find the starting quantum number. Use $E=\dfrac{1240\text{ eV}}{\lambda(\text{nm})}$.
= 5
~ Add the photon energies and compare with $54.4\left(1-\dfrac1{n^2}\right)$ eV.
> $\dfrac{1240}{108.5}=11.4$ eV and $\dfrac{1240}{30.4}=40.8$ eV. Total: $52.2$ eV.
> $\dfrac1{n^2}=1-\dfrac{52.2}{54.4}\approx0.04$, so $n=5$.
! Use $13.6Z^2=54.4$ eV, not $13.6$ eV.
@ c39-2|Solutions
The mole fraction of the solvent in an aqueous solution is $0.8$. Its molality is:
- $13.88$ mol/kg
- $1.388$ mol/kg
- $13.88\times10^{-2}$ mol/kg
- $13.88\times10^{-3}$ mol/kg
= 1
~ Take one mole of solution in total.
> Solute: $0.2$ mol. Water: $0.8\times18=14.4$ g.
> $m=\dfrac{0.2}{0.0144}=13.88$ mol/kg.
! The $0.8$ is the solvent, not the solute.
@ c39-3|Biomolecules
Glucose and galactose have the same configuration at every carbon except:
- C-4
- C-2
- C-3
- C-5
= 1
~ They are epimers: they differ at just one chiral centre.
> Glucose and galactose differ at C-4.
> Glucose and mannose differ at C-2.
! Do not mix up these two standard pairs.
@ c39-4|Equilibrium
The $K_{sp}$ of $\mathrm{Al(OH)_3}$ is $2.4\times10^{-24}$. Its molar solubility in $0.2$ M NaOH is:
- $3\times10^{-22}$
- $3\times10^{-19}$
- $12\times10^{-21}$
- $12\times10^{-23}$
= 1
~ The common ion fixes $[\mathrm{OH^-}]$ at $0.2$ M.
> $K_{sp}=s(0.2)^3$.
> $s=\dfrac{2.4\times10^{-24}}{8\times10^{-3}}=3\times10^{-22}$ M.
! Cube the hydroxide concentration.
@ c39-6|Biomolecules
Which statement about RNA is not true?
- It always has a double-stranded $\alpha$-helix structure
- It controls the synthesis of proteins
- It is found in the nucleus of the cell
- It usually does not replicate
= 1
~ RNA is normally a single strand.
> The double helix is the structure of DNA. RNA may fold back on itself in places, but it is not a double helix throughout.
> The other three statements are standard facts about RNA.
! Watch for "not true" in the question.
@ c39-7|Chemical thermodynamics
The enthalpy of sublimation of iodine is $24$ cal/g at $200^\circ$C. The specific heats of solid and vapour are $0.055$ and $0.031$ cal/g K. Find the enthalpy of sublimation at $250^\circ$C in cal/g.
= 22.8
~ Kirchhoff's relation: $\Delta H_2=\Delta H_1+\Delta C_p(T_2-T_1)$.
> $\Delta C_p=0.031-0.055=-0.024$.
> $24-0.024\times50=22.8$.
! $\Delta C_p$ is product minus reactant, so vapour minus solid.
@ c39-9|Organic analysis
An organic compound is fused with sodium peroxide and boiled with nitric acid. Ammonium molybdate then gives a yellow precipitate. The element present is:
- phosphorus
- sulphur
- nitrogen
- fluorine
= 1
~ This is the standard test for phosphorus.
> Sodium peroxide oxidises phosphorus to phosphate.
> Phosphate with ammonium molybdate gives yellow ammonium phosphomolybdate, $\mathrm{(NH_4)_3PO_4\cdot12MoO_3}$.
! Sulphur is tested by barium chloride, which gives a white precipitate.
@ c39-11|Chemical thermodynamics
An ideal gas expands from $1$ L to $10$ L against a constant external pressure of $1$ bar. The work done on the gas in kJ is:
- $-0.9$
- $-9.0$
- $-2.0$
- $+10.0$
= 1
~ $w=-P_{ext}\Delta V$ for an irreversible expansion.
> $w=-1\times9=-9$ L bar.
> $1$ L bar $=100$ J, so $w=-900$ J $=-0.9$ kJ.
! Forgetting the conversion gives $-9$.
@ c39-12|Hydrocarbons
Propene reacts with chlorine in water. The main product is:
- $\mathrm{CH_3CH(OH)CH_2Cl}$
- $\mathrm{CH_3CHClCH_2OH}$
- $\mathrm{CH_3CHClCH_2Cl}$
- $\mathrm{CH_3CH(OH)CH_2OH}$
= 1
~ Chlorine forms a cyclic chloronium ion. Water then attacks the carbon that carries more positive charge.
> That is the more substituted carbon, C2, so OH ends up there.
> Cl stays on C1, giving 1-chloropropan-2-ol.
! Water is in large excess, so the chlorohydrin wins over the dichloride.
@ c39-13|Chemical kinetics
For $x\mathrm A\to y\mathrm B$, $\log_{10}\left[-\dfrac{d[\mathrm A]}{dt}\right]=\log_{10}\left[\dfrac{d[\mathrm B]}{dt}\right]+0.3010$. A and B can be:
- $\mathrm{C_2H_4}$ and $\mathrm{C_4H_8}$
- $\mathrm{N_2O_4}$ and $\mathrm{NO_2}$
- $\mathrm{C_2H_2}$ and $\mathrm{C_6H_6}$
- $n$-butane and isobutane
= 1
~ $0.3010=\log2$, so A disappears twice as fast as B forms.
> $\dfrac xy=2$, so the reaction is $\mathrm{2A\to B}$.
> $\mathrm{2C_2H_4\to C_4H_8}$ fits.
! $\mathrm{N_2O_4\to2NO_2}$ has the ratio the other way round.
@ c39-16|Periodic properties
For the element with $Z=15$, the group number, number of valence electrons and valency are:
- 15, 5 and 3
- 16, 6 and 3
- 15, 6 and 2
- 16, 5 and 2
= 1
~ Write the configuration: $[\mathrm{Ne}]3s^23p^3$.
> This is phosphorus, in group 15 with $5$ valence electrons.
> It needs three more for an octet, so its usual valency is $3$.
! Group number for $p$-block elements is $10$ plus the valence electrons.
@ c39-18|Mole concept
$5$ mol of $\mathrm{AB_2}$ has mass $125\times10^{-3}$ kg and $10$ mol of $\mathrm{A_2B_2}$ has mass $300\times10^{-3}$ kg. The molar masses of A and B in kg/mol are:
- $5\times10^{-3}$ and $10\times10^{-3}$
- $10\times10^{-3}$ and $5\times10^{-3}$
- $25\times10^{-3}$ and $50\times10^{-3}$
- $50\times10^{-3}$ and $25\times10^{-3}$
= 1
~ Find each molar mass, then solve two equations.
> $A+2B=25$ and $2A+2B=30$ (in g/mol).
> Subtract: $A=5$, so $B=10$.
! Divide by the number of moles first.
@ c39-22|Electrochemistry
Standard potentials: $\mathrm{Co^{3+}/Co^{2+}}$ $+1.81$ V, $\mathrm{Pb^{4+}/Pb^{2+}}$ $+1.67$ V, $\mathrm{Ce^{4+}/Ce^{3+}}$ $+1.61$ V, $\mathrm{Bi^{3+}/Bi}$ $+0.20$ V. The increasing order of oxidising power is:
- $\mathrm{Bi^{3+}<Ce^{4+}<Pb^{4+}<Co^{3+}}$
- $\mathrm{Co^{3+}<Pb^{4+}<Ce^{4+}<Bi^{3+}}$
- $\mathrm{Ce^{4+}<Pb^{4+}<Bi^{3+}<Co^{3+}}$
- $\mathrm{Bi^{3+}<Pb^{4+}<Ce^{4+}<Co^{3+}}$
= 1
~ The higher the reduction potential, the stronger the oxidising agent.
> Order of potentials: $0.20<1.61<1.67<1.81$.
! Check whether the question wants increasing or decreasing order.
@ m39-1|Indefinite integration
$\displaystyle\int\frac{2x^3-1}{x^4+x}dx$ equals:
- $\ln\left|\dfrac{x^3+1}x\right|+C$
- $\ln\left|\dfrac{x^3+1}{x^2}\right|+C$
- $\dfrac12\ln\left|\dfrac{x^3+1}{x}\right|+C$
- $\ln\left|\dfrac{x}{x^3+1}\right|+C$
= 1
~ Divide top and bottom by $x^2$ so that the top is the derivative of the bottom.
> $\displaystyle\int\frac{2x-\frac1{x^2}}{x^2+\frac1x}dx=\ln\left|x^2+\frac1x\right|+C$.
> $x^2+\dfrac1x=\dfrac{x^3+1}x$.
! Partial fractions also work but take much longer.
@ m39-2|Functions
Let $f(x)=\sqrt x$, $g(x)=\tan x$ and $h(x)=\dfrac{1-x^2}{1+x^2}$. If $\phi(x)=h(f(g(x)))$, then $\phi\!\left(\dfrac\pi3\right)$ is:
- $\tan\dfrac{11\pi}{12}$
- $\tan\dfrac\pi{12}$
- $\tan\dfrac{5\pi}{12}$
- $\tan\dfrac{7\pi}{12}$
= 1
~ Simplify the composition before putting in the value.
> $\phi(x)=\dfrac{1-\tan x}{1+\tan x}=\tan\left(\dfrac\pi4-x\right)$.
> $\tan\left(-\dfrac\pi{12}\right)=\tan\left(\pi-\dfrac\pi{12}\right)=\tan\dfrac{11\pi}{12}$.
! The value is negative, which rules out $\tan\dfrac\pi{12}$.
@ m39-3|Definite integration
If $\displaystyle\int_0^{\pi/2}\frac{\cot x}{\cot x+\operatorname{cosec}x}dx=m(\pi+n)$, find $mn$.
= -1
~ Turn everything into sine and cosine.
> The integrand is $\dfrac{\cos x}{1+\cos x}=1-\dfrac12\sec^2\dfrac x2$.
> The integral is $\dfrac\pi2-1=\dfrac12(\pi-2)$.
> $m=\dfrac12,\ n=-2$, so $mn=-1$.
! $n$ carries its sign: it is $-2$.
@ m39-4|Sequences and series
$\alpha,\beta$ are the roots of $375x^2-25x-2=0$. Then $\displaystyle\sum_{r=1}^\infty\alpha^r+\sum_{r=1}^\infty\beta^r$ equals:
- $\dfrac1{12}$
- $\dfrac{21}{346}$
- $\dfrac{29}{358}$
- $\dfrac7{116}$
= 1
~ Both roots are small, so these are infinite GPs. Use the sum and product of the roots.
> $\dfrac\alpha{1-\alpha}+\dfrac\beta{1-\beta}=\dfrac{S-2P}{1-S+P}$.
> $S=\dfrac{25}{375}$ and $P=-\dfrac2{375}$, giving $\dfrac{29}{348}=\dfrac1{12}$.
! The sums start at $r=1$, so the first term is $\alpha$, not 1.
@ m39-5|Complex numbers
The equation $|z-i|=|z-1|$ represents:
- the line through the origin with slope $1$
- the line through the origin with slope $-1$
- a circle of radius $1$
- a circle of radius $\dfrac12$
= 1
~ Points equidistant from two fixed points lie on their perpendicular bisector.
> The points are $(0,1)$ and $(1,0)$.
> The bisector is $y=x$.
! The line joining the two points has slope $-1$. The bisector is perpendicular to it.
@ m39-6|Differentiation
If $e^y+xy=e$, the ordered pair $\left(\dfrac{dy}{dx},\dfrac{d^2y}{dx^2}\right)$ at $x=0$ is:
- $\left(-\dfrac1e,\dfrac1{e^2}\right)$
- $\left(\dfrac1e,\dfrac1{e^2}\right)$
- $\left(-\dfrac1e,-\dfrac1{e^2}\right)$
- $\left(\dfrac1e,-\dfrac1{e^2}\right)$
= 1
~ Differentiate implicitly twice and put in $x=0$, $y=1$.
> $e^yy'+y+xy'=0$ gives $y'=-\dfrac1e$.
> $e^yy''+e^y(y')^2+2y'+xy''=0$ gives $ey''+\dfrac1e-\dfrac2e=0$, so $y''=\dfrac1{e^2}$.
! Find $y$ at $x=0$ first: $e^y=e$ gives $y=1$.
@ m39-7|Permutations and combinations
In how many ways can $10$ objects be chosen from $31$, of which $10$ are identical and $21$ are distinct?
- $2^{20}$
- $2^{20}-1$
- $2^{20}+1$
- $2^{21}$
= 1
~ Choose how many distinct objects to take. The rest are filled with identical ones in one way.
> Number of ways: $\displaystyle\sum_{k=0}^{10}{}^{21}C_k$.
> That is exactly half of all $2^{21}$ subsets, because $21$ is odd. So $2^{20}$.
! Identical objects give one way for each count, not $^{10}C_r$.
@ m39-8|Application of derivatives
Let $m$ be the least $k$ for which $f(x)=x\sqrt{kx-x^2}$ is increasing on $[0,3]$, and let $M$ be the maximum of $f$ on $[0,3]$ when $k=m$. Then $(m,M)$ is:
- $(4,3\sqrt3)$
- $(4,3\sqrt2)$
- $(3,3\sqrt3)$
- $(5,3\sqrt6)$
= 1
~ Find where $f'\ge0$ over the whole interval.
> $f'(x)=\dfrac{3kx-4x^2}{2\sqrt{kx-x^2}}\ge0$ needs $k\ge\dfrac{4x}3$ for all $x\le3$.
> So $m=4$. Since $f$ increases, $M=f(3)=3\sqrt{12-9}=3\sqrt3$.
! The condition must hold at the worst point, $x=3$.
@ m39-9|Circles
Circles of radii $5$ cm and $12$ cm cut each other at $90^\circ$. The length of their common chord in cm is:
- $\dfrac{120}{13}$
- $\dfrac{60}{13}$
- $\dfrac{13}2$
- $\dfrac{13}5$
= 1
~ The radii to an intersection point are perpendicular, so the centres and that point form a right triangle.
> Distance between centres: $13$.
> Half the chord is the height to the hypotenuse: $\dfrac{5\times12}{13}=\dfrac{60}{13}$. Double it.
! $\dfrac{60}{13}$ is only half of the chord.
@ m39-10|Binomial theorem
Find the coefficient of $x^{18}$ in $(1+x)(1-x)^{10}(1+x+x^2)^9$.
= 84
~ Combine $(1-x)^9(1+x+x^2)^9=(1-x^3)^9$.
> The product is $(1-x^2)(1-x^3)^9$.
> $x^{18}$ from $(1-x^3)^9$: $^9C_6=84$. The other part needs $x^{16}$, which is not a multiple of 3.
! Pair one factor $(1-x)$ with $(1+x)$ and keep nine for the cube.
@ m39-12|Area under curves
The area of $\{(x,y):y^2\le4x,\ x+y\le1,\ x\ge0,\ y\ge0\}$ is $a\sqrt2+b$. Find $a-b$.
= 6
~ The boundary is the parabola up to where it meets the line, then the line.
> $(1-x)^2=4x$ gives $x_0=3-2\sqrt2=(\sqrt2-1)^2$.
> Area: $\dfrac43(\sqrt2-1)^3+\dfrac12(1-x_0)^2=\dfrac43(5\sqrt2-7)+2(3-2\sqrt2)$.
> $=\dfrac83\sqrt2-\dfrac{10}3$, so $a-b=\dfrac83+\dfrac{10}3=6$.
! $x_0$ is a perfect square, which makes $x_0^{3/2}$ easy.
@ m39-13|Statistics
Ten observations: the first four have mean $11$, the other six have mean $16$, and the sum of all squares is $2000$. Find the standard deviation.
= 2
~ $\sigma^2=\dfrac{\sum x^2}n-\bar x^2$.
> Mean: $\dfrac{44+96}{10}=14$.
> $\sigma^2=200-196=4$, so $\sigma=2$.
! Take the square root at the end.
@ m39-14|Matrices and determinants
$A$ is symmetric, $B$ is skew-symmetric and $A+B=\begin{bmatrix}2&3\\5&-1\end{bmatrix}$. Then $AB$ is:
- $\begin{bmatrix}4&-2\\-1&-4\end{bmatrix}$
- $\begin{bmatrix}4&-2\\1&-4\end{bmatrix}$
- $\begin{bmatrix}-4&2\\1&4\end{bmatrix}$
- $\begin{bmatrix}-4&-2\\-1&4\end{bmatrix}$
= 1
~ Any square matrix $X$ splits as $\dfrac{X+X^T}2+\dfrac{X-X^T}2$.
> $A=\begin{bmatrix}2&4\\4&-1\end{bmatrix}$ and $B=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$.
> Multiply: $AB=\begin{bmatrix}4&-2\\-1&-4\end{bmatrix}$.
! Check that $A+B$ gives the original before multiplying.
@ m39-15|Vectors
Let $\vec a=3\hat i+2\hat j+2\hat k$ and $\vec b=\hat i+2\hat j-2\hat k$. A vector of size $12$ perpendicular to both $\vec a+\vec b$ and $\vec a-\vec b$ is:
- $4(2\hat i-2\hat j-\hat k)$
- $4(2\hat i+2\hat j+\hat k)$
- $4(2\hat i+2\hat j-\hat k)$
- $4(-2\hat i-2\hat j+\hat k)$
= 1
~ It is along the cross product of the two vectors.
> $\vec a+\vec b=(4,4,0)$ and $\vec a-\vec b=(2,0,4)$.
> Cross product: $(16,-16,-8)=8(2,-2,-1)$. The vector $(2,-2,-1)$ has size $3$, so multiply it by $4$.
! You can also test the options: each dot product must be zero.
@ m39-16|Matrices and determinants
$B=\begin{bmatrix}5&2\alpha&1\\0&2&1\\\alpha&3&-1\end{bmatrix}$ is the inverse of a $3\times3$ matrix $A$. Find the sum of all $\alpha$ for which $\det A+1=0$.
= 1
~ $\det B=\dfrac1{\det A}$.
> $\det A=-1$ means $\det B=-1$.
> $\det B=2\alpha^2-2\alpha-25$. So $\alpha^2-\alpha-12=0$.
> The sum of roots is $1$.
! You do not need the roots, only their sum.
@ m39-17|Application of derivatives
The top of a $2$ m ladder slides down a wall at $25$ cm/s. When the top is $1$ m above the floor, the foot slides away at:
- $\dfrac{25}{\sqrt3}$ cm/s
- $25\sqrt3$ cm/s
- $25$ cm/s
- $\dfrac{25}3$ cm/s
= 1
~ Differentiate $x^2+y^2=4$ with respect to time.
> $x\dfrac{dx}{dt}=-y\dfrac{dy}{dt}$.
> At $y=1$, $x=\sqrt3$: $\dfrac{dx}{dt}=\dfrac{1\times25}{\sqrt3}$ cm/s.
! Only the ratio $\dfrac yx$ matters, so metres and centimetres do not clash.
@ m39-18|Trigonometry
The graph of $y=\sin x\sin(x+2)-\sin^2(x+1)$ is a straight line lying in:
- the third and fourth quadrants only
- the first, second and fourth quadrants
- the first, third and fourth quadrants
- the second and third quadrants only
= 1
~ Use $\sin(A-B)\sin(A+B)=\sin^2A-\sin^2B$ with $A=x+1$, $B=1$.
> $\sin x\sin(x+2)=\sin^2(x+1)-\sin^21$.
> $y=-\sin^21$, a horizontal line below the $x$-axis.
! The $1$ and $2$ are in radians.
@ m39-19|Sequences and series
$S_n$ is the sum of the first $n$ terms of an AP. If $S_4=16$ and $S_6=-48$, find $S_{10}$.
= -320
~ Write two equations in $a$ and $d$.
> $2a+3d=8$ and $2a+5d=-16$.
> $d=-12$, $a=22$.
> $S_{10}=5(44-108)=-320$.
! Divide $S_6=3(2a+5d)$ by 3, not by 6.
@ m39-20|Limits and continuity
$f$ is continuously differentiable with $f(2)=6$ and $f'(2)=\dfrac1{48}$. If $\displaystyle\int_6^{f(x)}4t^3dt=(x-2)g(x)$, find $\displaystyle\lim_{x\to2}g(x)$.
= 18
~ The limit is a $\frac00$ form, so use L'Hôpital's rule with Leibniz' rule.
> $\lim g(x)=\lim\dfrac{4f(x)^3f'(x)}1$.
> $=4\times216\times\dfrac1{48}=18$.
! Do not forget the factor $f'(x)$ from the upper limit.
@ m39-21|Inverse trigonometric functions
$\sin^{-1}\dfrac{12}{13}-\sin^{-1}\dfrac35$ equals:
- $\dfrac\pi2-\sin^{-1}\dfrac{56}{65}$
- $\pi-\sin^{-1}\dfrac{63}{65}$
- $\dfrac\pi2-\cos^{-1}\dfrac9{65}$
- $\pi-\cos^{-1}\dfrac{33}{65}$
= 1
~ Take the sine of the difference, then rewrite it.
> $\sin(A-B)=\dfrac{12}{13}\cdot\dfrac45-\dfrac5{13}\cdot\dfrac35=\dfrac{33}{65}$.
> So $\cos(A-B)=\dfrac{56}{65}$ and $A-B=\cos^{-1}\dfrac{56}{65}=\dfrac\pi2-\sin^{-1}\dfrac{56}{65}$.
! The direct answer $\sin^{-1}\dfrac{33}{65}$ is not listed, so convert it.
@ m39-22|Probability
Three of the six vertices of a regular hexagon are chosen at random. The probability that they form an equilateral triangle is:
- $\dfrac1{10}$
- $\dfrac15$
- $\dfrac3{10}$
- $\dfrac3{20}$
= 1
~ Count the equilateral triangles directly.
> Taking alternate vertices gives $2$ triangles.
> Total choices: $^6C_3=20$. Probability: $\dfrac2{20}=\dfrac1{10}$.
! There are two such triangles, not one.
@ p40-3|Dual nature of matter
An electron, a proton and a $\mathrm{He^{2+}}$ ion have the same kinetic energy. Their de Broglie wavelengths satisfy:
- $\lambda_e>\lambda_p>\lambda_{He}$
- $\lambda_e<\lambda_p<\lambda_{He}$
- $\lambda_e>\lambda_{He}>\lambda_p$
- $\lambda_e=\lambda_p=\lambda_{He}$
= 1
~ $\lambda=\dfrac h{\sqrt{2mK}}$, so at equal $K$ the lightest has the longest wavelength.
> Masses: $m_e<m_p<m_{He}$.
> The wavelengths follow in the reverse order.
! Charge matters only if they were accelerated through the same voltage.
@ p40-6|Gravitation
A satellite's speed at its farthest point from the Earth is $\dfrac16$ of its speed at the closest point. The ratio of the closest to the farthest distance is:
- $1:6$
- $1:3$
- $1:2$
- $3:4$
= 1
~ Angular momentum is conserved, and at both points the velocity is perpendicular to the radius.
> $v_cr_c=v_fr_f$.
> $\dfrac{r_c}{r_f}=\dfrac{v_f}{v_c}=\dfrac16$.
! Distance and speed are inversely related at these two points.
@ p40-7|Atoms and nuclei
In $\mathrm{^7Li+p\to2\,{}^4He}$ the masses in u are Li $7.0160$, H $1.0079$ and He $4.0026$. The energy from $20$ g of lithium is about:
- $1.3\times10^6$ kWh
- $4.5\times10^5$ kWh
- $8\times10^6$ kWh
- $6.8\times10^5$ kWh
= 1
~ Energy per reaction from the mass defect, times the number of lithium nuclei.
> $\Delta m=8.0239-8.0052=0.0187$ u, which gives $17.4$ MeV.
> Nuclei: $\dfrac{20}7\times6.02\times10^{23}=1.72\times10^{24}$.
> Energy: $3.0\times10^{25}$ MeV $=4.8\times10^{12}$ J. Divide by $3.6\times10^6$.
! Two helium nuclei form, so double the helium mass.
@ p40-8|Work, energy and power
Two molecules interact with $U=-\dfrac A{r^6}+\dfrac B{r^{12}}$. At equilibrium the separation and potential energy are:
- $\left(\dfrac{2B}A\right)^{1/6},\ -\dfrac{A^2}{4B}$
- $\left(\dfrac BA\right)^{1/6},\ 0$
- $\left(\dfrac B{2A}\right)^{1/6},\ -\dfrac{A^2}{2B}$
- $\left(\dfrac{2B}A\right)^{1/6},\ -\dfrac{A^2}{2B}$
= 1
~ Equilibrium is where $\dfrac{dU}{dr}=0$.
> $\dfrac{6A}{r^7}=\dfrac{12B}{r^{13}}$, so $r^6=\dfrac{2B}A$.
> $U=-\dfrac{A^2}{2B}+\dfrac{A^2}{4B}=-\dfrac{A^2}{4B}$.
! Where $U=0$ is not the equilibrium point.
@ p40-9|Circular motion
A clock's second hand is $0.1$ m long. The acceleration of its tip is of the order of:
- $10^{-3}$ m/s²
- $10^{-4}$ m/s²
- $10^{-2}$ m/s²
- $10^{-1}$ m/s²
= 1
~ $a=\omega^2r$ with a period of $60$ s.
> $\omega=\dfrac{2\pi}{60}\approx0.105$ rad/s.
> $a=0.011\times0.1=1.1\times10^{-3}$ m/s².
! Use the 60 s period, not 1 s.
@ p40-11|Moving charges and magnetism
An electron moves along $+x$ at $6\times10^6$ m/s in an electric field of $300$ V/cm along $+y$. The magnetic field that keeps it on a straight line is:
- $5\times10^{-3}$ T along $+z$
- $5\times10^{-3}$ T along $-z$
- $3\times10^{-4}$ T along $+z$
- $3\times10^{-4}$ T along $-z$
= 1
~ The forces cancel when $\vec E=-\vec v\times\vec B$.
> $B=\dfrac Ev=\dfrac{3\times10^4}{6\times10^6}=5\times10^{-3}$ T.
> $\vec v\times\vec B$ must be along $-y$. Since $\hat x\times\hat z=-\hat y$, $\vec B$ is along $+z$.
! The condition does not depend on the sign of the charge. Convert V/cm to V/m.
@ p40-13|Ray optics
A point object is $1$ m in front of a convex lens of focal length $0.5$ m. A plane mirror stands $2$ m behind the lens. The final image, after the light returns through the lens, is:
- real, $2.6$ m from the mirror
- virtual, $2.6$ m from the mirror
- real, $1.6$ m from the mirror
- virtual, $1$ m from the mirror
= 1
~ Follow the light: lens, mirror, lens.
> Lens: $u=1$ m $=2f$, so the image is $1$ m behind the lens and $1$ m in front of the mirror.
> Mirror: image $1$ m behind it, which is $3$ m from the lens.
> Lens again: $\dfrac1v=\dfrac1{0.5}-\dfrac13=\dfrac53$, so $v=0.6$ m on the object's side. That is $2+0.6=2.6$ m from the mirror.
! The question measures from the mirror, not the lens.
@ p40-14|Laws of motion
An insect crawls up the inside of a hemispherical bowl of radius $1$ m. The coefficient of friction is $0.75$. The greatest height it reaches from the bottom is:
- $0.20$ m
- $0.45$ m
- $0.60$ m
- $0.80$ m
= 1
~ It slips when the slope angle reaches the angle of friction.
> $\tan\theta=0.75$, so $\cos\theta=0.8$.
> $h=R(1-\cos\theta)=1-0.8=0.20$ m.
! $0.80$ m is the depth below the rim level, not the height from the bottom.
@ p40-15|Kinetic theory
A gas molecule has $3$ translational and $2$ rotational degrees of freedom. For one mole, the internal energy and $\gamma$ are:
- $\dfrac52RT,\ \dfrac75$
- $\dfrac52RT,\ \dfrac65$
- $\dfrac32RT,\ \dfrac75$
- $\dfrac52RT,\ \dfrac53$
= 1
~ Each degree of freedom carries $\tfrac12RT$ per mole.
> $f=5$, so $U=\dfrac52RT$.
> $\gamma=1+\dfrac2f=\dfrac75$.
! $\dfrac53$ belongs to monatomic gases.
@ p40-16|Oscillations
A mass $m$ hangs from a wire of length $L$, area $A$ and Young's modulus $Y$. Its frequency of vertical oscillation is:
- $\dfrac1{2\pi}\sqrt{\dfrac{YA}{mL}}$
- $\dfrac1{2\pi}\sqrt{\dfrac{mL}{YA}}$
- $\dfrac1{2\pi}\sqrt{\dfrac{YL}{mA}}$
- $\dfrac1\pi\sqrt{\dfrac{YA}{mL}}$
= 1
~ A stretched wire acts as a spring.
> $F=\dfrac{YA}L\Delta L$, so $k=\dfrac{YA}L$.
> $f=\dfrac1{2\pi}\sqrt{\dfrac km}$.
! A longer wire is less stiff, so $L$ must be in the denominator.
@ p40-18|Moving charges and magnetism
A particle of charge $q$ and mass $m$ moves straight towards a screen at distance $d$. A uniform magnetic field $B$ parallel to the screen fills the space. The greatest speed for which it does not hit the screen is:
- $\dfrac{qBd}m$
- $\dfrac{qBd}{2m}$
- $\dfrac{2qBd}m$
- $\dfrac{qBd}{3m}$
= 1
~ The particle moves in a circle. At its closest it has gone forward by one radius.
> It misses if $r\le d$.
> $r=\dfrac{mv}{qB}$, so $v_{\max}=\dfrac{qBd}m$.
! Forward travel is $r$, not $2r$. The $2r$ is sideways.
@ p40-19|Conservation of momentum
Two bodies of equal mass and equal speed collide and stick together. They move off at half the original speed. Find the angle in degrees between their initial velocities.
= 120
~ Add the momenta as vectors.
> Resultant of two equal momenta: $2mv\cos\dfrac\theta2$.
> After: $2m\cdot\dfrac v2=mv$. So $\cos\dfrac\theta2=\dfrac12$ and $\theta=120^\circ$.
! $60^\circ$ is half of the answer.
@ p40-20|Electromagnetic waves
A laser beam has intensity $\dfrac{315}\pi$ W/m². Find the r.m.s. electric field in V/m to the nearest integer. ($\varepsilon_0=8.86\times10^{-12}$ SI units, $c=3\times10^8$ m/s)
= 194
~ In terms of the r.m.s. field, $I=\varepsilon_0cE_{rms}^2$.
> $I=100.3$ W/m² and $\varepsilon_0c=2.658\times10^{-3}$.
> $E_{rms}=\sqrt{\dfrac{100.3}{2.658\times10^{-3}}}=\sqrt{37720}\approx194$.
! The factor $\frac12$ appears only with the peak field.
@ p40-21|Errors and measurement
The density of a sphere is found from its mass (error $6.0\%$) and diameter (error $1.5\%$). The maximum error in density is $\dfrac x{100}\%$. Find $x$.
= 1050
~ $\rho\propto\dfrac m{d^3}$, and maximum errors always add.
> $6.0+3\times1.5=10.5\%$.
> $10.5=\dfrac x{100}$, so $x=1050$.
! Multiply the diameter's error by 3.
@ p40-22|Kinetic theory
A diatomic gas at $250$ K fills a volume $V_1$ at pressure $P_1$. It is heated to $2000$ K in a volume $2V_1$, and $25\%$ of the molecules split into atoms. Find $\dfrac{P_2}{P_1}$.
= 5
~ Use $PV=nRT$ and count the particles after splitting.
> From $n$ moles: $0.75n$ molecules remain and $0.5n$ moles of atoms form. Total: $1.25n$.
> $\dfrac{P_2}{P_1}=\dfrac{1.25\times2000}{2\times250}=5$.
! Each molecule that splits gives two particles.
@ c40-2|Solutions
In a binary solution of density $d$, component 2 has mole fraction $x_2$. Molar masses are $M_1$ and $M_2$ in g/mol and $d$ is in g/mL. The molarity of component 2 is:
- $\dfrac{1000\,d\,x_2}{M_1+x_2(M_2-M_1)}$
- $\dfrac{1000\,x_2}{M_1+x_2(M_2-M_1)}$
- $\dfrac{d\,x_2}{M_2+x_2(M_2-M_1)}$
- $\dfrac{1000\,d\,x_1}{M_1+x_2(M_2-M_1)}$
= 1
~ Take one mole of solution in total.
> Mass: $(1-x_2)M_1+x_2M_2$ grams. Volume: that divided by $d$, in mL.
> Molarity: $\dfrac{x_2}{\text{volume in L}}$, that is $\dfrac{1000\,d\,x_2}{\text{mass}}$.
! Convert mL to L: that is where the $1000$ comes from.
@ c40-3|Equilibrium
For $0.01$ M solutions of HCl, NaOH, $\mathrm{CH_3COONa}$ and NaCl, the decreasing order of pOH is:
- HCl > NaCl > $\mathrm{CH_3COONa}$ > NaOH
- NaOH > $\mathrm{CH_3COONa}$ > NaCl > HCl
- HCl > $\mathrm{CH_3COONa}$ > NaCl > NaOH
- NaCl > HCl > $\mathrm{CH_3COONa}$ > NaOH
= 1
~ The most acidic solution has the highest pOH.
> HCl is strongly acidic and NaCl is neutral.
> $\mathrm{CH_3COONa}$ is weakly basic because acetate hydrolyses. NaOH is strongly basic.
! Ordering by pH gives exactly the reverse.
@ c40-4|Equilibrium
For $\mathrm{Fe_2N(s)+\tfrac32H_2(g)\rightleftharpoons2Fe(s)+NH_3(g)}$:
- $K_c=K_p(RT)^{1/2}$
- $K_c=K_p(RT)^{-1/2}$
- $K_c=K_p(RT)^{3/2}$
- $K_c=K_p(RT)$
= 1
~ $K_p=K_c(RT)^{\Delta n_g}$, counting gases only.
> $\Delta n_g=1-\dfrac32=-\dfrac12$.
> $K_p=K_c(RT)^{-1/2}$, so $K_c=K_p(RT)^{1/2}$.
! Leave out the solids $\mathrm{Fe_2N}$ and Fe.
@ c40-9|d- and f-block elements
Which lanthanoid does not show the $+4$ oxidation state?
- Eu
- Ce
- Tb
- Dy
= 1
~ The $+4$ state is favoured when it gives $4f^0$ or $4f^7$, or comes close to it.
> $\mathrm{Ce^{4+}}$ is $4f^0$ and $\mathrm{Tb^{4+}}$ is $4f^7$. Dy is also known in $+4$ compounds.
> Europium reaches $4f^7$ as $\mathrm{Eu^{2+}}$, so it prefers $+2$ and $+3$.
! Europium and ytterbium are the standard $+2$ lanthanoids.
@ c40-14|Chemical thermodynamics
An equilibrium constant is $10$ at $25^\circ$C and $100$ at $100^\circ$C. With $R=8.314$ J/mol K, the values of $\Delta H^\circ$, $\Delta G^\circ(25^\circ\mathrm C)$ and $\Delta G^\circ(100^\circ\mathrm C)$ in kJ/mol are about:
- $28.4,\ -5.71,\ -14.3$
- $28.4,\ -14.3,\ -5.71$
- $0.64,\ -5.71,\ -14.3$
- $-28.4,\ 5.71,\ 14.3$
= 1
~ Use $\Delta G^\circ=-RT\ln K$ and the van 't Hoff equation.
> $\Delta G^\circ_{298}=-8.314(298)(2.303)=-5.71$ kJ and $\Delta G^\circ_{373}=-8.314(373)(4.606)=-14.3$ kJ.
> $\ln10=\dfrac{\Delta H^\circ}R\left(\dfrac1{298}-\dfrac1{373}\right)$ gives $\Delta H^\circ=28.4$ kJ.
! $K$ rises with temperature, so $\Delta H^\circ$ must be positive.
@ c40-16|Organic analysis
In a Carius estimation, $1.6$ g of a compound gave $1.88$ g of AgBr. Find the percentage by mass of bromine. (Ag $=108$, Br $=80$)
= 50
~ Each mole of AgBr holds one mole of bromine.
> $\dfrac{1.88}{188}=0.01$ mol, which is $0.8$ g of Br.
> $\dfrac{0.8}{1.6}\times100=50$.
! Use the molar mass of AgBr, $188$.
@ c40-17|Electrochemistry
$\mathrm{KClO_3}$ is made by $\mathrm{6OH^-+Cl^-\to ClO_3^-+3H_2O+6e^-}$ at $60\%$ current efficiency. How many hours at $2$ A make $10$ g of it? Give the nearest integer. ($M=122$, $F=96500$)
= 11
~ Find the charge needed, then allow for the efficiency.
> Moles: $\dfrac{10}{122}=0.082$. Charge: $6\times0.082\times96500=47460$ C.
> Charge to supply: $\dfrac{47460}{0.6}=79100$ C.
> Time: $\dfrac{79100}{2\times3600}\approx11$ h.
! Divide by the efficiency. Multiplying gives too short a time.
@ c40-18|Coordination compounds
The boiling point elevation of $0.10$ m $\mathrm{CrCl_3\cdot xNH_3}$ is twice that of $0.05$ m $\mathrm{CaCl_2}$. Both ionise fully and the coordination number is $6$. Find $x$.
= 5
~ Elevation is proportional to $i\times m$.
> $\mathrm{CaCl_2}$: $3\times0.05=0.15$. Twice that is $0.30$, so $i=3$ for the complex.
> Three ions means $[\mathrm{Cr(NH_3)_5Cl}]\mathrm{Cl_2}$, so $x=5$.
! One chloride must be inside the bracket to keep the coordination number at 6.
@ c40-19|p-block elements
How many Cl=O bonds are there in the usual structure of perchloric acid?
= 3
~ Draw $\mathrm{HClO_4}$ as $\mathrm{HO{-}ClO_3}$.
> One oxygen carries the hydrogen, with a single Cl–O bond.
> The other three oxygens are double-bonded.
! Number of Cl=O bonds: HClO $0$, $\mathrm{HClO_2}$ $1$, $\mathrm{HClO_3}$ $2$, $\mathrm{HClO_4}$ $3$.
@ m40-1|Complex numbers
The region $|z|-\mathrm{Re}(z)\le1$, with $z=x+iy$, is the same as:
- $y^2\le2\left(x+\dfrac12\right)$
- $y^2\le x+\dfrac12$
- $y^2\ge2(x+1)$
- $y^2\ge x+1$
= 1
~ Move the real part across and square.
> $\sqrt{x^2+y^2}\le1+x$.
> $x^2+y^2\le1+2x+x^2$, so $y^2\le2x+1$.
! Squaring is safe here because $1+x\ge0$ follows from the inequality.
@ m40-2|Differential equations
The general solution of $\sqrt{1+x^2+y^2+x^2y^2}+xy\dfrac{dy}{dx}=0$ is:
- $\sqrt{1+y^2}+\sqrt{1+x^2}=\dfrac12\ln\dfrac{\sqrt{1+x^2}+1}{\sqrt{1+x^2}-1}+C$
- $\sqrt{1+y^2}-\sqrt{1+x^2}=\dfrac12\ln\dfrac{\sqrt{1+x^2}+1}{\sqrt{1+x^2}-1}+C$
- $\sqrt{1+y^2}+\sqrt{1+x^2}=\dfrac12\ln\dfrac{\sqrt{1+x^2}-1}{\sqrt{1+x^2}+1}+C$
- $\sqrt{1+y^2}-\sqrt{1+x^2}=\dfrac12\ln\dfrac{\sqrt{1+x^2}-1}{\sqrt{1+x^2}+1}+C$
= 1
~ Factorise: $1+x^2+y^2+x^2y^2=(1+x^2)(1+y^2)$. Then it separates.
> $\dfrac{y\,dy}{\sqrt{1+y^2}}=-\dfrac{\sqrt{1+x^2}}x\,dx$.
> Put $u=\sqrt{1+x^2}$: the right side is $-\displaystyle\int\frac{u^2}{u^2-1}du=-u-\frac12\ln\frac{u-1}{u+1}$.
> So $\sqrt{1+y^2}=-u+\dfrac12\ln\dfrac{u+1}{u-1}+C$.
! Flipping the fraction inside the logarithm changes its sign.
@ m40-3|Area under curves
The area of $\{(x,y):|x|+|y|\le1,\ 2y^2\ge|x|\}$ is:
- $\dfrac56$
- $\dfrac13$
- $\dfrac16$
- $\dfrac7{12}$
= 1
~ The region is symmetric in both axes. Work in the first quadrant and multiply by 4.
> $2y^2=1-y$ gives $y=\dfrac12$.
> Quarter area: $\displaystyle\int_0^{1/2}2y^2dy+\int_{1/2}^1(1-y)dy=\frac1{12}+\frac18=\frac5{24}$.
> Total: $\dfrac56$.
! Integrating along $y$ avoids square roots.
@ m40-4|Sequences and series
$a,b,c,d,p$ are distinct non-zero reals with $(a^2+b^2+c^2)p^2-2(ab+bc+cd)p+(b^2+c^2+d^2)=0$. Then:
- $a,b,c,d$ are in GP
- $a,b,c,d$ are in AP
- $a,c,p$ are in AP
- $a,c,p$ are in GP
= 1
~ The expression is a sum of three squares.
> $(ap-b)^2+(bp-c)^2+(cp-d)^2=0$.
> Each square is zero, so $\dfrac ba=\dfrac cb=\dfrac dc=p$.
! A sum of real squares is zero only if every one is zero.
@ m40-5|Permutations and combinations
Two families of three members and one family of four sit in a row so that no family is split. The number of arrangements is:
- $(3!)^3\cdot4!$
- $(3!)^2\cdot4!$
- $3!\cdot(4!)^3$
- $2!\cdot3!\cdot4!$
= 1
~ Treat each family as one block, then arrange the members inside.
> Blocks: $3!$.
> Inside: $3!\cdot3!\cdot4!$. Total: $(3!)^3\cdot4!$.
! The two families of three are different people, so do not divide by $2!$.
@ m40-6|Matrices and determinants
$x+y+z=2$, $x+2y+3z=5$, $x+3y+\lambda z=\mu$ has infinitely many solutions for $(\lambda,\mu)$ equal to:
- $(5,8)$
- $(6,9)$
- $(4,7)$
- $(5,7)$
= 1
~ Subtract equations to compare what remains.
> Second minus first: $y+2z=3$. Third minus second: $y+(\lambda-3)z=\mu-5$.
> These must be the same: $\lambda=5$ and $\mu=8$.
! $(5,7)$ makes the system inconsistent, with no solution.
@ m40-9|Probability
Three numbers are chosen at random from $11$ consecutive natural numbers. The probability that they can form an AP with positive common difference is:
- $\dfrac5{33}$
- $\dfrac{10}{99}$
- $\dfrac5{101}$
- $\dfrac{15}{101}$
= 1
~ If the smallest and largest have the same parity, the middle term is fixed.
> Eleven consecutive numbers have $6$ of one parity and $5$ of the other.
> Favourable: $^6C_2+{}^5C_2=25$. Total: $^{11}C_3=165$.
> $\dfrac{25}{165}=\dfrac5{33}$.
! Count pairs of end terms. That is easier than counting by common difference.
@ m40-10|Functions
$f(x+y)=f(x)f(y)$ for natural numbers $x,y$, and $\displaystyle\sum_{x=1}^\infty f(x)=2$. Then $\dfrac{f(4)}{f(2)}$ is:
- $\dfrac49$
- $\dfrac23$
- $\dfrac13$
- $\dfrac19$
= 1
~ The rule gives $f(x)=a^x$ with $a=f(1)$.
> $\dfrac a{1-a}=2$, so $a=\dfrac23$.
> $\dfrac{f(4)}{f(2)}=a^2=\dfrac49$.
! The sum starts from $x=1$, so the numerator is $a$.
@ m40-11|Binomial theorem
The fractional part of $\dfrac{3^{200}}8$ is:
- $\dfrac18$
- $\dfrac38$
- $\dfrac58$
- $\dfrac78$
= 1
~ Find the remainder of $3^{200}$ when divided by 8.
> $3^{200}=9^{100}=(8+1)^{100}$.
> Every term except the last has a factor 8, so the remainder is $1$.
! Group as powers of 9 first.
@ m40-12|Limits and continuity
Find $\displaystyle\lim_{x\to1}\frac{\displaystyle\int_0^{(x-1)^2}t\cos(t^2)\,dt}{(x-1)\sin(x-1)}$.
= 0
~ Estimate how fast the top and bottom go to zero.
> The integral is $\dfrac12\sin\left((x-1)^4\right)\approx\dfrac12(x-1)^4$.
> The bottom behaves like $(x-1)^2$. The ratio behaves like $\dfrac12(x-1)^2\to0$.
! L'Hôpital's rule works too, but comparing orders is quicker.
@ m40-13|Statistics
If $\displaystyle\sum_{i=1}^n(x_i-a)=n$ and $\displaystyle\sum_{i=1}^n(x_i-a)^2=na$ with $n,a>1$, the standard deviation of the $n$ observations is:
- $\sqrt{a-1}$
- $a-1$
- $n\sqrt{a-1}$
- $\sqrt{n(a-1)}$
= 1
~ Shifting every value by $a$ does not change the spread.
> With $y_i=x_i-a$: $\sigma^2=\dfrac{na}n-\left(\dfrac nn\right)^2=a-1$.
! $a-1$ is the variance, not the standard deviation.
@ m40-14|Quadratic equations
$\alpha,\beta$ are the roots of $x^2-64x+256=0$. Find $\left(\dfrac{\alpha^3}{\beta^5}\right)^{1/8}+\left(\dfrac{\beta^3}{\alpha^5}\right)^{1/8}$.
= 2
~ Combine over a common denominator to bring out $\alpha+\beta$ and $\alpha\beta$.
> The sum is $\dfrac{\alpha+\beta}{(\alpha\beta)^{5/8}}$.
> $=\dfrac{64}{(2^8)^{5/8}}=\dfrac{64}{32}=2$.
! Solving for the roots makes this much harder.
@ m40-15|Definite integration
If $I_1=\displaystyle\int_0^1(1-x^{50})^{100}dx$ and $I_2=\displaystyle\int_0^1(1-x^{50})^{101}dx=\alpha I_1$, then $\alpha$ is:
- $\dfrac{5050}{5051}$
- $\dfrac{5051}{5050}$
- $\dfrac{5049}{5050}$
- $\dfrac{5050}{5049}$
= 1
~ Split off one factor and integrate by parts.
> $I_2=I_1-\displaystyle\int_0^1x\cdot x^{49}(1-x^{50})^{100}dx$.
> By parts the last integral is $\dfrac{I_2}{50\times101}=\dfrac{I_2}{5050}$.
> $I_2\left(1+\dfrac1{5050}\right)=I_1$, so $\alpha=\dfrac{5050}{5051}$.
! $1-x^{50}<1$, so $I_2<I_1$ and $\alpha$ must be below 1.
@ m40-16|Vectors
$\vec a$ and $\vec b$ are unit vectors. Find the greatest value of $\sqrt3|\vec a+\vec b|+|\vec a-\vec b|$.
= 4
~ For unit vectors at angle $\theta$: $|\vec a+\vec b|=2\cos\dfrac\theta2$ and $|\vec a-\vec b|=2\sin\dfrac\theta2$.
> The expression is $2\left(\sqrt3\cos\dfrac\theta2+\sin\dfrac\theta2\right)$.
> Its greatest value is $2\sqrt{3+1}=4$, at $\theta=60^\circ$.
! Check that the best angle is allowed: $\dfrac\theta2=30^\circ$ is.
@ m40-17|Limits and continuity
Let $f(x)=x^5\sin\dfrac1x+5x^2$ for $x<0$, $f(0)=0$ and $f(x)=x^5\cos\dfrac1x+\lambda x^2$ for $x>0$. Find $\lambda$ for which $f''(0)$ exists.
= 5
~ The $x^5$ terms vanish too fast to affect $f''(0)$.
> The second derivative at $0$ from the left is $10$ and from the right is $2\lambda$.
> They agree when $\lambda=5$.
! With $x^3$ or $x^4$ in place of $x^5$ you would have to check the oscillating part.
@ m40-18|Sets and relations
Set $A$ has $m$ elements and set $B$ has $n$. $A$ has $112$ more subsets than $B$. Find $mn$.
= 28
~ $2^m-2^n=112$. Take out the smaller power.
> $2^n(2^{m-n}-1)=16\times7$.
> $2^n=16$ and $2^{m-n}=8$, so $n=4$ and $m=7$.
> $mn=28$.
! One factor is a power of 2 and the other is odd, so the split is unique.
@ p41-1|Mechanical properties of solids
Four identical hollow steel columns hold up a $50\times10^3$ kg structure. Each has inner radius $50$ cm and outer radius $100$ cm. With $Y=2.0\times10^{11}$ Pa and $g=9.8$ m/s², the compressive strain in each is:
- $2.60\times10^{-7}$
- $1.04\times10^{-6}$
- $1.87\times10^{-3}$
- $7.07\times10^{-4}$
= 1
~ Strain is stress divided by $Y$, and each column takes a quarter of the load.
> Load on each: $\dfrac{50\times10^3\times9.8}4=1.225\times10^5$ N.
> Area: $\pi(1^2-0.5^2)=2.36$ m².
> Strain: $\dfrac{1.225\times10^5}{2.36\times2\times10^{11}}=2.6\times10^{-7}$.
! Forgetting to divide by four gives the value $1.04\times10^{-6}$.
@ p41-2|Moving charges and magnetism
A current of $1.5$ A flows clockwise round an equilateral triangle of side $9$ cm. The field at its centroid is:
- $3\times10^{-5}$ T, into the plane
- $3\times10^{-5}$ T, out of the plane
- $3\times10^{-7}$ T, into the plane
- $2\sqrt3\times10^{-5}$ T, out of the plane
= 1
~ Add the equal fields of three finite wires.
> Distance to each side: $r=\dfrac{9}{2\sqrt3}=2.6$ cm. Each side subtends $60^\circ$ on either side.
> $B=3\times\dfrac{\mu_0I}{4\pi r}(2\sin60^\circ)=3\times10^{-5}$ T.
> Clockwise current gives a field into the plane.
! Use the distance to the side, not to the vertex.
@ p41-3|Rotational motion
Two solid spheres, each of mass $1.5$ kg and radius $50$ cm, are fixed to the ends of a light rod with their centres $5$ m apart. Find the moment of inertia in kg m² about the axis through the rod's midpoint and perpendicular to it.
= 19.05
~ Use the parallel-axis theorem for each sphere.
> Each: $\dfrac25(1.5)(0.25)+1.5(2.5)^2=0.15+9.375=9.525$.
> Two spheres: $19.05$.
! The distance to the axis is $2.5$ m, half the separation.
@ p41-4|Vectors
$\vec P\perp\vec Q$. Forces $\vec P+\vec Q$ and $\vec P-\vec Q$ have resultant $\sqrt{3(P^2+Q^2)}$ when the angle between them is $\theta_1$ and $\sqrt{2(P^2+Q^2)}$ when it is $\theta_2$.
Statement I: $\theta_1<\theta_2$. Statement II: $\theta_1=60^\circ$ and $\theta_2=90^\circ$.
- I is true, II is false
- I is false, II is true
- Both are true
- Both are false
= 3
~ Both forces have the same size, $s=\sqrt{P^2+Q^2}$, because $\vec P\perp\vec Q$.
> $R^2=2s^2(1+\cos\theta)$.
> $R^2=3s^2$ gives $\cos\theta_1=\dfrac12$ and $\theta_1=60^\circ$. $R^2=2s^2$ gives $\theta_2=90^\circ$.
> Both statements hold.
! A larger angle always means a smaller resultant.
@ p41-5|Atoms and nuclei
A free electron of energy $2.6$ eV is captured by $\mathrm{H^+}$, forming hydrogen in the first excited state and a photon. With $h=6.6\times10^{-34}$ J s, the photon's frequency is:
- $1.45\times10^{15}$ Hz
- $1.45\times10^{9}$ Hz
- $0.19\times10^{15}$ Hz
- $9\times10^{27}$ Hz
= 1
~ The photon takes the electron's kinetic energy plus the binding energy of the level.
> First excited state: $-3.4$ eV.
> Photon energy: $2.6+3.4=6.0$ eV.
> $\nu=\dfrac{6\times1.6\times10^{-19}}{6.6\times10^{-34}}=1.45\times10^{15}$ Hz.
! Subtracting ($3.4-2.6=0.8$ eV) gives the value $0.19\times10^{15}$ Hz.
@ p41-6|Heat transfer
The space between concentric shells of radii $r_1<r_2$ is filled with material of conductivity $K$. The shells are at $\theta_1<\theta_2$. The radial rate of heat flow is:
- $\dfrac{4\pi Kr_1r_2(\theta_2-\theta_1)}{r_2-r_1}$
- $\dfrac{\pi Kr_1r_2(\theta_2-\theta_1)}{r_2-r_1}$
- $\dfrac{K(\theta_2-\theta_1)}{r_2-r_1}$
- $\dfrac{K(\theta_2-\theta_1)(r_2-r_1)}{4\pi r_1r_2}$
= 1
~ The area changes with radius, so add up the thermal resistance of thin shells.
> $R=\displaystyle\int_{r_1}^{r_2}\frac{dr}{4\pi Kr^2}=\frac1{4\pi K}\left(\frac1{r_1}-\frac1{r_2}\right)$.
> Rate $=\dfrac{\theta_2-\theta_1}R$.
! $\dfrac{KA\Delta\theta}d$ works only when the area is constant.
@ p41-7|Dual nature of matter
Two ideal gases, one of electrons and one of protons, have the same temperature and number of particles. The ratio of the position uncertainty of an electron to that of a proton is proportional to:
- $\sqrt{\dfrac{m_p}{m_e}}$
- $\sqrt{\dfrac{m_e}{m_p}}$
- $\dfrac{m_p}{m_e}$
- $\left(\dfrac{m_p}{m_e}\right)^{3/2}$
= 1
~ $\Delta x\sim\dfrac\hbar{\Delta p}$, and the spread in momentum is of the order of the thermal momentum.
> At one temperature $p\sim\sqrt{3mk_BT}$, so $p\propto\sqrt m$.
> $\dfrac{\Delta x_e}{\Delta x_p}=\dfrac{p_p}{p_e}=\sqrt{\dfrac{m_p}{m_e}}$.
! The lighter particle is the more spread out.
@ p41-8|Oscillations
A pendulum has period $T$ in air. It is placed in a liquid whose density is $\dfrac14$ of the bob's, and its thread is made longer by $\dfrac13$. Ignoring drag, the new period is:
- $\dfrac43T$
- $T$
- $\dfrac34T$
- $\dfrac32T$
= 1
~ Buoyancy reduces the effective gravity.
> $g'=g\left(1-\dfrac14\right)=\dfrac34g$ and $l'=\dfrac43l$.
> $T'=T\sqrt{\dfrac{4/3}{3/4}}=\dfrac43T$.
! Both changes make the period longer.
@ p41-10|Units and dimensions
If velocity $V$, time $T$ and force $F$ are the base quantities, the dimensions of mass are:
- $[FTV^{-1}]$
- $[FT^{-1}V^{-1}]$
- $[FT^2V]$
- $[FVT^{-1}]$
= 1
~ Start from $F=ma$.
> $a=\dfrac VT$, so $m=\dfrac{FT}V$.
! Impulse $FT=mV$ gives this at once.
@ p41-11|Electromagnetic waves
In an EM wave, $\vec B=B_0\dfrac{\hat i+\hat j}{\sqrt2}\cos(kz-\omega t)$. At $t=0$, charges $4\pi$ C at $z=\dfrac\pi k$ and $2\pi$ C at $z=\dfrac{3\pi}k$ both move with velocity $0.5c\,\hat i$. The ratio of the forces on them is:
- $2:1$
- $1:2$
- $2\sqrt2:1$
- $\sqrt2:1$
= 1
~ Compare the fields at the two points first.
> $\cos\pi=\cos3\pi=-1$, so both charges feel the same $\vec E$ and $\vec B$.
> The velocities are equal too, so force is proportional to charge: $4\pi:2\pi=2:1$.
! There is no need to work out $\vec E$ or any cross product.
@ p41-14|Kinetic theory
A mixture of hydrogen and oxygen has volume $500$ cm³, temperature $300$ K, pressure $400$ kPa and mass $0.76$ g. The ratio of the mass of oxygen to that of hydrogen is:
- $16:3$
- $3:16$
- $8:3$
- $3:8$
= 1
~ The gas law gives the total moles and the mass gives a second equation.
> $n=\dfrac{4\times10^5\times5\times10^{-4}}{8.3\times300}\approx0.08$.
> $a+b=0.08$ and $2a+32b=0.76$ give $b=0.02$ and $a=0.06$.
> Masses: $0.64$ g and $0.12$ g, a ratio of $16:3$.
! The ratio of moles is $1:3$. The question wants masses.
@ p41-19|Gravitation
For $r<R$, the ratio of the acceleration due to gravity at depth $r$ to that at height $r$, with $R$ the Earth's radius, is:
- $1+\dfrac rR-\dfrac{r^2}{R^2}-\dfrac{r^3}{R^3}$
- $1+\dfrac rR+\dfrac{r^2}{R^2}+\dfrac{r^3}{R^3}$
- $1-\dfrac rR-\dfrac{r^2}{R^2}-\dfrac{r^3}{R^3}$
- $1+\dfrac rR-\dfrac{r^2}{R^2}+\dfrac{r^3}{R^3}$
= 1
~ Use the exact forms, because $r$ is not small.
> Depth: $g\left(1-\dfrac rR\right)$. Height: $\dfrac g{(1+r/R)^2}$.
> Ratio: $\left(1-\dfrac rR\right)\left(1+\dfrac rR\right)^2$. Expand it.
! $g(1-2h/R)$ holds only for small heights.
@ p41-20|Capacitors
A $200\,\mu$F capacitor is connected to a $200$ V battery. A dielectric with $\kappa=2$ is inserted while the battery stays connected. Find the change in stored energy in joules.
= 4
~ The voltage is fixed, so use $U=\tfrac12CV^2$.
> Before: $\tfrac12(200\times10^{-6})(4\times10^4)=4$ J.
> The capacitance doubles, so the energy becomes $8$ J. The change is $4$ J.
! With the battery disconnected, the energy would halve instead.
@ p41-21|Magnetism and matter
A solenoid has $1000$ turns per metre and carries $0.75$ A. The relative permeability of its core is raised from $500$ to $750$. The fractional change in the core's magnetic moment is about $\dfrac x{499}$. Find $x$.
= 250
~ The magnetisation is $M=(\mu_r-1)H$, and $H$ does not change.
> Before: $499H$. After: $749H$.
> Fractional change: $\dfrac{749-499}{499}=\dfrac{250}{499}$.
! Use $\mu_r-1$, not $\mu_r$.
@ p41-23|Wave optics
In Young's experiment $d=0.3$ mm and $D=1.5$ m. The fourth bright fringes on the two sides of the centre are $2.4$ cm apart. The frequency of the light is $x\times10^{14}$ Hz. Find $x$.
= 5
~ The distance covers eight fringe widths.
> $\beta=\dfrac{2.4}8=0.3$ cm.
> $\lambda=\dfrac{\beta d}D=\dfrac{3\times10^{-3}\times3\times10^{-4}}{1.5}=6\times10^{-7}$ m.
> $\nu=\dfrac c\lambda=5\times10^{14}$ Hz.
! Four fringes on each side make eight, not four.
@ p41-24|Errors and measurement
On a vernier calliper, $10$ vernier divisions equal $9$ main divisions of $1$ mm. For a spherical bob the main scale reads $10$ mm and the $8$th vernier line coincides. The zero error is $+0.04$ cm. The bob's radius is $x\times10^{-2}$ cm. Find $x$.
= 52
~ True reading $=$ main $+$ vernier $-$ zero error.
> Least count: $0.1$ mm. Reading: $10+0.8=10.8$ mm.
> Corrected: $10.8-0.4=10.4$ mm.
> Radius: $5.2$ mm $=52\times10^{-2}$ cm.
! Subtract a positive zero error, and halve the diameter.
@ p41-25|Thermodynamics
A gas with $\gamma=1.5$ is compressed adiabatically from $1200$ cm³ to $300$ cm³, starting at $200$ kPa. Find the size of the work done, in joules.
= 480
~ For an adiabatic change $|W|=\dfrac{|P_2V_2-P_1V_1|}{\gamma-1}$.
> $P_2=200\times4^{1.5}=1600$ kPa.
> $P_1V_1=240$ J and $P_2V_2=480$ J.
> $|W|=\dfrac{240}{0.5}=480$ J.
! $4^{1.5}=8$, not 6.
@ p41-28|Current electricity
A resistor gives out $192$ J in $1$ s with a current of $4$ A. Find the heat in joules given out in $5$ s when the current is doubled.
= 3840
~ $H=I^2Rt$.
> Doubling the current makes the rate four times as large: $768$ J/s.
> In $5$ s: $3840$ J.
! You do not need to find $R$, though it is $12\,\Omega$.
@ c41-9|Coordination compounds
The spin-only magnetic moment of $[\mathrm{Fe(CO)_4(C_2O_4)}]^+$ in BM is:
- $1.73$
- $5.92$
- $0$
- $3.87$
= 1
~ Find the oxidation state, then decide the spin.
> $x+0-2=+1$, so iron is $+3$, which is $3d^5$.
> CO is a strong-field ligand, so the complex is low spin with one unpaired electron.
> $\mu=\sqrt{1\times3}=1.73$ BM.
! Oxalate has charge $-2$.
@ c41-15|Solutions
$1.22$ g of an organic acid dissolved in $100$ g of acetone ($K_b=1.7$) raises its boiling point by $0.17^\circ$C. The same mass in $100$ g of benzene ($K_b=2.6$) forms dimers completely. The rise in benzene is $x\times10^{-2}{}^\circ$C. Find $x$.
= 13
~ The acetone result gives the molality. Dimerising halves the number of particles.
> Molality: $\dfrac{0.17}{1.7}=0.1$ mol/kg. It is the same in benzene.
> $\Delta T_b=\dfrac12\times2.6\times0.1=0.13=13\times10^{-2}$.
! For complete dimerisation $i=\frac12$.
@ c41-16|Atomic structure
Find the magnetic quantum number of the outermost electron of $\mathrm{Zn^+}$.
= 0
~ Write the configuration of the ion.
> Zn is $[\mathrm{Ar}]3d^{10}4s^2$, so $\mathrm{Zn^+}$ is $[\mathrm{Ar}]3d^{10}4s^1$.
> A $4s$ electron has $l=0$, so $m_l=0$.
! The electron lost is from $4s$, not $3d$.
@ c41-17|Equilibrium
$50$ mL of $1$ M HCl is mixed with $30$ mL of $1$ M NaOH. The pH is $x\times10^{-4}$. Find $x$. ($\log2.5=0.3979$)
= 6021
~ Find the acid left over and use the total volume.
> Left: $50-30=20$ mmol in $80$ mL, so $[\mathrm{H^+}]=0.25$ M.
> $\mathrm{pH}=-\log0.25=1-0.3979=0.6021$.
! Divide by $80$ mL, not $50$ mL.
@ c41-18|Chemical kinetics
For a reaction, $\log_{10}k=20.35-\dfrac{2.47\times10^3}T$. Find the activation energy in kJ/mol to the nearest integer. ($R=8.314$ J/mol K)
= 47
~ Compare with $\log k=\log A-\dfrac{E_a}{2.303RT}$.
> $E_a=2.47\times10^3\times2.303\times8.314=47290$ J/mol.
> That is about $47$ kJ/mol.
! Leave out 2.303 only if the equation uses $\ln k$.
@ c41-19|Mole concept
$20.0$ g of $\mathrm{Na_2O}$ is dissolved to make $500$ mL of NaOH solution. Its concentration is $x\times10^{-1}$ M. Find $x$ to the nearest integer. (Na $=23$, O $=16$)
= 13
~ $\mathrm{Na_2O+H_2O\to2NaOH}$.
> Moles of oxide: $\dfrac{20}{62}=0.3226$. Moles of NaOH: $0.645$.
> Concentration: $\dfrac{0.645}{0.5}=1.29$ M $=12.9\times10^{-1}$.
! Each mole of oxide gives two moles of NaOH.
@ c41-20|Chemical bonding
Find the number of unpaired electrons in $\mathrm{O_2^{2-}}$ by molecular orbital theory.
= 0
~ Count the electrons in the antibonding $\pi^*$ orbitals.
> $\mathrm{O_2}$ has two unpaired electrons in two $\pi^*$ orbitals.
> Two extra electrons fill both, so none are unpaired.
! The superoxide ion $\mathrm{O_2^-}$ has one.
@ c41-21|Organic analysis
In Dumas' method, $\mathrm{C_2H_7N}$ is heated with CuO by the general equation $\mathrm{C_xH_yN_z}+\left(2x+\dfrac y2\right)\mathrm{CuO}\to x\mathrm{CO_2}+\dfrac y2\mathrm{H_2O}+\cdots$. Find $y$.
= 7
~ $y$ is simply the number of hydrogen atoms in the molecule.
> $\mathrm{C_2H_7N}$ has $x=2$, $y=7$ and $z=1$.
> Check: $\dfrac72$ water molecules hold $7$ hydrogen atoms.
! The coefficient of water is $\dfrac y2$, not $y$.
@ m41-3|Probability
Let $S=\{1,2,3,4,5,6\}$. The probability that a randomly chosen onto function $g:S\to S$ satisfies $g(3)=2g(1)$ is:
- $\dfrac1{10}$
- $\dfrac1{15}$
- $\dfrac1{30}$
- $\dfrac15$
= 1
~ An onto function from a finite set to itself is a permutation, so there are $6!$.
> $(g(1),g(3))$ can be $(1,2)$, $(2,4)$ or $(3,6)$.
> The rest can be arranged in $4!$ ways: $\dfrac{3\cdot4!}{6!}=\dfrac1{10}$.
! $g(1)=4$ would need $g(3)=8$, which is not in $S$.
@ m41-4|Functions
$f:\mathbb N\to\mathbb N$ satisfies $f(m+n)=f(m)+f(n)$ and $f(6)=18$. Find $f(2)\cdot f(3)$.
= 54
~ The rule gives $f(n)=nf(1)$.
> $6f(1)=18$, so $f(1)=3$.
> $f(2)f(3)=6\times9=54$.
! Do not confuse this with $f(m)f(n)$, which gives powers.
@ m41-5|Limits and continuity
Let $\alpha=\displaystyle\lim_{x\to\pi/4}\frac{\tan^3x-\tan x}{\cos\left(x+\frac\pi4\right)}$ and $\beta=\displaystyle\lim_{x\to0}(\cos x)^{\cot x}$. If they are the roots of $ax^2+bx-4=0$, then $(a,b)$ is:
- $(1,3)$
- $(1,-3)$
- $(-1,3)$
- $(-1,-3)$
= 1
~ Put $x=\dfrac\pi4+h$ in the first. Use the $1^\infty$ rule in the second.
> $\tan x(\tan^2x-1)\approx4h$ and $\cos\left(\dfrac\pi2+h\right)\approx-h$, so $\alpha=-4$.
> $\beta=e^{\lim\cot x(\cos x-1)}=e^0=1$.
> Product: $-\dfrac4a=-4$, so $a=1$. Sum: $-b=-3$, so $b=3$.
! The sum of the roots is $-\dfrac ba$. Watch the sign.
@ m41-6|Conic sections
The locus of the midpoints of segments from $(-3,-5)$ to points on $\dfrac{x^2}4+\dfrac{y^2}9=1$ is:
- $36x^2+16y^2+108x+80y+145=0$
- $36x^2+16y^2+90x+56y+145=0$
- $9x^2+4y^2+18x+8y+145=0$
- $36x^2+16y^2+72x+32y+145=0$
= 1
~ Write the ellipse point in terms of the midpoint $(h,k)$.
> The point is $(2h+3,2k+5)$.
> $\dfrac{(2h+3)^2}4+\dfrac{(2k+5)^2}9=1$. Multiply by $36$ and expand.
! The signs change: $x=2h-(-3)=2h+3$.
@ m41-9|Logarithms
The sum of the roots of $x+1-2\log_2(3+2^x)+2\log_4(10-2^{-x})=0$ is:
- $\log_211$
- $\log_213$
- $\log_214$
- $\log_212$
= 1
~ Write everything in base 2 and put $t=2^x$.
> $2\log_4N=\log_2N$, so $2^{x+1}(10-2^{-x})=(3+2^x)^2$.
> $20t-2=9+6t+t^2$, so $t^2-14t+11=0$.
> Product of the values of $t$: $2^{x_1+x_2}=11$.
! The product of the $t$ values gives the sum of the $x$ values.
@ m41-10|Complex numbers
If $\dfrac{z-i}{z-1}$ is purely imaginary, the least value of $|z-(3+3i)|$ is:
- $2\sqrt2$
- $3\sqrt2$
- $6\sqrt2$
- $2\sqrt2-1$
= 1
~ A purely imaginary ratio means a right angle at $z$. So $z$ lies on the circle with diameter from $i$ to $1$.
> Centre $\left(\dfrac12,\dfrac12\right)$, radius $\dfrac1{\sqrt2}$.
> Distance from $(3,3)$ to the centre: $\dfrac5{\sqrt2}$.
> Least distance: $\dfrac5{\sqrt2}-\dfrac1{\sqrt2}=2\sqrt2$.
! Subtract the radius from the distance to the centre.
@ m41-11|Sequences and series
For an AP, $\dfrac{S_{10}}{S_p}=\dfrac{100}{p^2}$ with $p\ne10$. Then $\dfrac{a_{11}}{a_{10}}$ is:
- $\dfrac{21}{19}$
- $\dfrac{19}{21}$
- $\dfrac{121}{100}$
- $\dfrac{100}{121}$
= 1
~ $S_n\propto n^2$ means $a_n\propto2n-1$.
> $\dfrac{2a+9d}{2a+(p-1)d}=\dfrac{10}p$ gives $d=2a$ for $p\neq10$.
> $a_n=a(2n-1)$, so $\dfrac{a_{11}}{a_{10}}=\dfrac{21}{19}$.
! $\dfrac{121}{100}$ is the ratio of the sums.
@ m41-12|Coordinate geometry
The points $(\alpha,\beta)$ for which the triangle with $(5,6)$ and $(3,2)$ has area $12$ form a set $A$. The least length of a segment from the origin to a point of $A$ is:
- $\dfrac8{\sqrt5}$
- $\dfrac{16}{\sqrt5}$
- $\dfrac4{\sqrt5}$
- $\dfrac{12}{\sqrt5}$
= 1
~ A fixed base and area mean a fixed height. So $A$ is a pair of lines parallel to the base.
> Base: $\sqrt{20}$ along $2x-y-4=0$. Height: $\dfrac{24}{2\sqrt5}=\dfrac{12}{\sqrt5}$.
> The origin is $\dfrac4{\sqrt5}$ from the base line, so the distances to the two lines are $\dfrac8{\sqrt5}$ and $\dfrac{16}{\sqrt5}$.
! There are two lines. Pick the one on the origin's side.
@ m41-13|Definite integration
With $[x]$ the greatest integer function, $\pi^2\displaystyle\int_0^2\sin\frac{\pi x}2\,(x-[x])^{[x]}dx$ equals:
- $4(\pi-1)$
- $4(\pi+1)$
- $2(\pi-1)$
- $2(\pi+1)$
= 1
~ Split at $x=1$, where $[x]$ changes.
> On $(0,1)$ the power is $0$: $\displaystyle\int_0^1\sin\frac{\pi x}2dx=\frac2\pi$.
> On $(1,2)$ put $u=x-1$: $\displaystyle\int_0^1u\cos\frac{\pi u}2du=\frac2\pi-\frac4{\pi^2}$.
> Total times $\pi^2$: $4\pi-4$.
! Anything to the power $0$ is $1$, so the first part is not zero.
@ m41-14|Statistics
Seven observations have mean $8$ and variance $16$. Two of them are $6$ and $8$. The variance of the other five is:
- $\dfrac{536}{25}$
- $\dfrac{134}5$
- $\dfrac{92}5$
- $\dfrac{112}5$
= 1
~ Recover $\sum x$ and $\sum x^2$, then remove the two known values.
> $\sum x=56$ and $\sum x^2=7(16+64)=560$.
> Other five: sum $42$, squares $560-100=460$.
> Variance: $\dfrac{460}5-\left(\dfrac{42}5\right)^2=92-70.56=21.44=\dfrac{536}{25}$.
! Use the new mean, $8.4$, for the five.
@ m41-15|Binomial theorem
The coefficient of $a^7b^8$ in $(a+2b+4ab)^{10}$ is $K\cdot2^{16}$. Find $K$.
= 315
~ Use the multinomial theorem with powers $i,j,k$ for $a$, $2b$ and $4ab$.
> $i+j+k=10$, $i+k=7$, $j+k=8$ give $k=5,\ j=3,\ i=2$.
> Coefficient: $\dfrac{10!}{2!\,3!\,5!}\cdot2^3\cdot4^5=2520\cdot2^{13}$.
> $2520=315\cdot2^3$, so it is $315\cdot2^{16}$ and $K=315$.
! Three equations fix a single term, so there is nothing to add.
@ m41-16|Number theory
How many four-digit numbers are multiples of neither $7$ nor $3$?
= 5143
~ Inclusion–exclusion on $9000$ numbers.
> Multiples of $7$: $1428-142=1286$. Of $3$: $3000$. Of $21$: $476-47=429$.
> Multiples of at least one: $1286+3000-429=3857$.
> $9000-3857=5143$.
! Count up to 9999 and subtract the count up to 999.
@ m41-17|Indefinite integration
If $\displaystyle\int\frac{\sin x}{\sin^3x+\cos^3x}dx=\alpha\ln|1+\tan x|+\beta\ln|1-\tan x+\tan^2x|+\gamma\tan^{-1}\frac{2\tan x-1}{\sqrt3}+C$, find $18(\alpha+\beta+\gamma^2)$.
= 3
~ Divide by $\cos^3x$ and put $t=\tan x$.
> The integral becomes $\displaystyle\int\frac{t}{1+t^3}dt=\int\left[\frac{-1/3}{1+t}+\frac{(t+1)/3}{t^2-t+1}\right]dt$.
> This gives $\alpha=-\dfrac13$, $\beta=\dfrac16$ and $\gamma=\dfrac1{\sqrt3}$.
> $18\left(-\dfrac13+\dfrac16+\dfrac13\right)=3$.
! Split $t+1$ as $\frac12(2t-1)+\frac32$ to separate the logarithm from the arctangent.
@ m41-18|Matrices and determinants
How many matrices $A=\begin{bmatrix}a&b\\0&d\end{bmatrix}$ with $a,b,d\in\{-1,0,1\}$ satisfy $(I-A)^3=I-A^3$?
= 8
~ $I$ commutes with $A$, so expand as usual.
> $I-3A+3A^2-A^3=I-A^3$ gives $A^2=A$.
> So $a^2=a$, $d^2=d$ and $b(a+d)=b$. Hence $a,d\in\{0,1\}$.
> If $a+d=1$: $2$ choices of $(a,d)$ and $3$ of $b$, making $6$. Otherwise $b=0$: $2$ more.
> Total: $8$.
! $A^2=A$ does not force $A$ to be $0$ or $I$.
@ m41-19|Area under curves
The line $y=mx$ bisects the area bounded by $x=0$, $y=0$, $x=\dfrac32$ and $y=1+4x-x^2$. Find $12m$.
= 26
~ The part under the line is a triangle.
> Total area: $\displaystyle\int_0^{3/2}(1+4x-x^2)dx=\frac32+\frac92-\frac98=\frac{39}8$.
> Triangle: $\dfrac12\cdot\dfrac32\cdot\dfrac{3m}2=\dfrac{9m}8$.
> $\dfrac{9m}8=\dfrac{39}{16}$, so $m=\dfrac{13}6$ and $12m=26$.
! Check that the line stays below the curve: at $x=1.5$ they are at $3.25$ and $4.75$.
@ m41-20|Application of derivatives
A cubic $f$ has $f(1)=-10$, $f(-1)=6$, a local minimum at $x=1$, and $f'$ has a local minimum at $x=-1$. Find $f(3)$.
= 22
~ A local minimum of $f'$ at $-1$ means $f''(x)=k(x+1)$. Integrate back.
> $f'(x)=\dfrac k2(x+1)^2+c$, and $f'(1)=0$ gives $c=-2k$.
> $f(x)=\dfrac k6(x+1)^3-2kx+e$. The two values give $k=6$ and $e=-6$.
> $f(3)=64-36-6=22$.
! Starting from $ax^3+bx^2+cx+d$ works but needs four equations.
`;
const SRC = { 39: 'JEE Main 2019 · 12 Apr, Shift 1', 40: 'JEE Main 2020 · 6 Sep, Shift 1', 41: 'JEE Main 2021 · 31 Aug, Shift 2', 42: 'JEE Main 2022 · 30 Jul, Shift 2', 43: 'JEE Main 2023 · 15 Apr, Shift 1', 24: 'JEE Main 2024 · 27 Jan, Shift 1', 25: 'JEE Main 2025 · 22 Jan, Shift 1', 26: 'JEE Main 2026 · 22 Jan, Shift 1', 36: 'JEE Main 2026 · 8 Apr, Shift 2' };
const turn = (id, opts) => +id.slice(1, 3) < 36 || opts.length !== 4 || /is true|^Both/.test(opts[0]) ? 0 : [...id].reduce((n, c) => n * 7 + c.charCodeAt(0), 3) % 4;
const BANK = BANK_TEXT.split(/^@ /m).slice(1).map(b => {
  const L = b.trimEnd().split('\n'), [id, ch] = L[0].split('|');
  const o = { id, ch, s: id[0].toUpperCase(), y: +id.slice(1, 3), q: '', o: [], steps: [] };
  for (const l of L.slice(1)) {
    const k = l.slice(0, 2), v = l.slice(2);
    if (k === '- ') o.o.push(v); else if (k === '= ') o.a = +v; else if (k === '~ ') o.idea = v;
    else if (k === '> ') o.steps.push(v); else if (k === '! ') o.trap = v; else o.q += (o.q ? '\n' : '') + l;
  }
  o.t = o.o.length ? 'mcq' : 'num'; o.src = SRC[o.y];
  // Options are written with the answer first in newer batches, so turn them round by a fixed amount for each id
  const r = turn(o.id, o.o); if (r) { o.o = o.o.map((_, i, L) => L[(i - r + 4) % 4]); o.a = (o.a - 1 + r) % 4 + 1; } o.y = +o.src.slice(11, 13); return o;
});
