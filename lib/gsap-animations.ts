import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { AnimationConfig, ScrollTriggerConfig } from '@/types/animations';

export class GSAPAnimations {
    public static fadeIn(
        element: gsap.TweenTarget,
        config: AnimationConfig = {}
    ): gsap.core.Tween {
        const { duration = 1, delay = 0, ease = "power3.out" } = config;

        return gsap.fromTo(element,
            {
                opacity: 0,
                y: 50
            },
            {
                opacity: 1,
                y: 0,
                duration,
                delay,
                ease
            }
        );
    }

    public static staggerChildren(
        parent: gsap.TweenTarget,
        child: gsap.TweenTarget,
        config: AnimationConfig = {}
    ): gsap.core.Tween {
        const { duration = 0.5, delay = 0.1, ease = "back.out(1.7)" } = config;

        return gsap.fromTo(child,
            {
                opacity: 0,
                y: 30
            },
            {
                opacity: 1,
                y: 0,
                duration,
                stagger: delay,
                ease,
                scrollTrigger: {
                    trigger: parent as gsap.DOMTarget,
                    start: "top 80%",
                }
            }
        );
    }

    public static parallax(
        element: gsap.TweenTarget,
        speed: number = 1,
        config: ScrollTriggerConfig = { trigger: element as string }
    ): gsap.core.Tween {
        return gsap.to(element, {
            yPercent: -50 * speed,
            ease: "none",
            scrollTrigger: {
                trigger: config.trigger,
                start: config.start || "top bottom",
                end: config.end || "bottom top",
                scrub: config.scrub ?? true
            }
        });
    }

    public static timeline(animations: gsap.TweenVars[]): gsap.core.Timeline {
        const tl = gsap.timeline();
        animations.forEach(animation => tl.to(animation.target, animation.vars));
        return tl;
    }
}