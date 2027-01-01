// Question bank. Format per entry:
// @ id|chapter   id = subject letter + year + number (m25-1). Ids are saved in students' attempts: never reuse or rename one.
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
`;
const SRC = { 24: 'JEE Main 2024 · 27 Jan, Shift 1', 25: 'JEE Main 2025 · 22 Jan, Shift 1', 26: 'JEE Main 2026 · 22 Jan, Shift 1' };
const BANK = BANK_TEXT.split(/^@ /m).slice(1).map(b => {
  const L = b.trimEnd().split('\n'), [id, ch] = L[0].split('|');
  const o = { id, ch, s: id[0].toUpperCase(), y: +id.slice(1, 3), q: '', o: [], steps: [] };
  for (const l of L.slice(1)) {
    const k = l.slice(0, 2), v = l.slice(2);
    if (k === '- ') o.o.push(v); else if (k === '= ') o.a = +v; else if (k === '~ ') o.idea = v;
    else if (k === '> ') o.steps.push(v); else if (k === '! ') o.trap = v; else o.q += (o.q ? '\n' : '') + l;
  }
  o.t = o.o.length ? 'mcq' : 'num'; o.src = SRC[o.y]; return o;
});
