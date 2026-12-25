import React, { useState } from "react";

export default function Marquee() {
    const [paused, setPaused] = useState(false);

    return (
        <section className="gym-marquee" aria-label="FORGE Fitness Club">
            <div className={`marquee-track ${paused ? "paused" : ""}`} aria-hidden="true">
                {[0, 1].map(group => (
                    <div className="marquee-group" key={group}>
                        {[0, 1, 2, 3].map(item => (
                            <span key={item}>
                                FORGE <b>FITNESS CLUB</b><i>✳</i>
                            </span>
                        ))}
                    </div>
                ))}
            </div>

            <button className="marquee-pause" onClick={() => setPaused(!paused)}>
                {paused ? "Riprendi" : "Pausa"}
            </button>
        </section>
    );
}