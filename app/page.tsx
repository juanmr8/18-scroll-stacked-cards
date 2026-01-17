"use client"
import { motion, MotionValue, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
export default function Page() {
	const cards = ["#e8e6d9", "#ffe8d6", "#f5f2ed", "#e6f3ff", "#f0e6ff"]

	return (
		<div>
			<div className="relative mt-[50vh]">
				{cards.map((item, index) => (
					<Card key={index} bg={item} index={index} />
				))}
			</div>
		</div>
	)
}

const Card = ({ bg, index }: { bg?: string; index: number }) => {
	const cardRef = useRef<HTMLDivElement>(null)

	const { scrollYProgress } = useScroll({
		target: cardRef,
		offset: ["start end", "start 10%"], // From entering to reaching sticky point
	})

	const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85 + (index * 0.05)])

	return (
		<div
			ref={cardRef}
			className="h-screen flex items-center justify-center sticky top-0"
		>
			<motion.div
				style={{
					backgroundColor: bg,
					top: `calc(-5vh + ${index * 25}px)`,
					scale,
					transformOrigin: "top"
				}}
				className="relative w-[400px] h-[500px] rounded-lg p-[50px]"
			>
				<Icon scrollYProgress={scrollYProgress} pathIndex={index} />
			</motion.div>
		</div>
	)
}

const Icon = ({ scrollYProgress, pathIndex }: { scrollYProgress: MotionValue<number>, pathIndex: number }) => {
	const pathLength = useTransform(scrollYProgress, [0.8, 1], [0, 1])
	const paths = [
		"M250 50 C150 80 120 150 180 220 S200 300 150 350 C100 400 150 480 250 450 S400 420 380 350 C360 280 320 250 350 180 S320 100 250 50",
		"M100 150 C150 80 200 120 250 150 C300 180 350 140 400 200 C450 260 380 300 320 280 C260 260 240 320 180 340 C120 360 80 300 100 240 C120 180 160 200 200 180 C240 160 220 220 180 250",
		"M150 100 Q80 180 120 260 T200 380 Q280 420 360 380 T440 260 Q480 180 420 120 T320 80 Q240 60 180 100 T150 180",
		"M80 250 C80 120 180 80 280 150 S400 100 450 200 C500 300 420 380 320 350 S200 420 150 320 C100 220 180 180 250 220 S320 280 280 360 C240 440 160 420 120 340",
		"m435 113-2-1-2-1h-6l-21-1-14 2a185 185 0 0 0-50 13 117 117 0 0 0-42 32 141 141 0 0 0-17 24c-4 7-7 13-8 20l-2 12a55 55 0 0 1-8 19l-1-1-1-1 4-6c3-4 5-7 6-11l1-4-2-8-7-8-5-3-1-1-2-5 2-6 5-18 8-23c2-7 6-14 10-20l7-11 3-5 3-2h1v1l-3 6c-1 5-4 9-6 13l-8 14-11 22-7 17v8l1 1h2l2-1 2-1 6-5 12-12 11-10 10-12a465 465 0 0 0 23-34l3-8 1-8-1-8c-1-3-3-6-6-8s-7-3-10-3l-16 4a94 94 0 0 0-36 19 125 125 0 0 0-19 23l-5 10-3 8a37 37 0 0 0 2 26l6 10 10 12v1l-1 3-8-3-11-4-2-14c-1-4-1-8-3-11l-4-12a238 238 0 0 0-15-27 223 223 0 0 0-36-39l-10-9-12-10a257 257 0 0 1-24-21l-12-8-9-2h-3l-2 1c-1 0-2 1-2 3l1 4 14 13 14 14 9 13 13 16 13 15 10 12 15 16 10 10 8 10 7 9 6 10 3 5-7-2h-8l-3 1-3 2c-2 3-2 6-2 9a64 64 0 0 0 7 27h-21l-22 1-11 1-2 1-1 1 1 1 3 1 6 2 17 10 16 11 12 7 19 9 17 9 2 1 2 8 4 10 1 5-14 1-16-4c-11-3-23-6-35-7a39 39 0 0 0-18 4l-7 5-8 6-3 2-2 2v1l1 1 3 1h4l11-2 10-3c10-2 18-4 28-4h9a204 204 0 0 0-26 6v1l1 1h1l-1 4-1 125c-1 60-10 23l-6 16-5 16-2 8-1-2Zm-8 5 8 4-2 8-1 7-2 8-2 6-1-2-3-10-5-10-3-10v-4l11 3Zm-12 4 1 2-6-9-2-2h3l3 1 1 8Zm-11-16-6-10-6-9-9-11-10-10-12-13-12-13-14-16-15-18-8-11-15-16-10-9c-3-3-4-4-4-6v-1h1v-1h6l6 1 10 5 11 9 6 7 8 6 13 12 10 9 16 14a257 257 0 0 1 28 37 271 271 0 0 1 13 29l2 11 1 11a108 108 0 0 0-7-2l-4-5Zm-6 52c2 3 6 4 9 6l11 7 1 4 2 3 1 7 1 12 1 4-3-2-14-7-14-7a224 224 0 0 1-39-24 135 135 0 0 0-17-8l-3-1v-1l8-1h16l32-1 1 2 7 7Zm5-10h-12l-1-1-5-13-1-15c-1-2 0-5 1-6l2-1 2-1h10l7 1 2 3 4 7 4 6 5 11 3 12-21-3Zm21-1-2-9v-1l2 6 1 6 1 2-2-4Zm12 25-2 2-1-4c-1-6-5-12-7-17a41 41 0 0 1 11 5v12l-1 2Zm1-16h-1l-7-4c2-3 4-14 4-16l3-13v-1l1 1 1 1 1 4-1 7a113 113 0 0 0-1 21Zm1 7v-4l4 4-4 5v-5Zm4 6-3 3v1-2l-1-1 4-6 1 1 1 1-2 3Zm3 16-3 7a45 45 0 0 1-8 12l1-7a103 103 0 0 1 3-17l2-3 6-6 1 2c1 4-1 8-2 12Zm169-138-5 2-18 8-34 16c-15 8-28 18-41 28l-32 29-16 15-18 20-3 3-2-2a86 86 0 0 0 8-14l2-7 2-14 4-10 8-14 12-15a142 142 0 0 1 42-33l13-5 9-3a178 178 0 0 1 59-6l9 1a19 19 0 0 1 2 0l-1 1Z"
	]
	return (
		<div className="h-full w-full">
			<motion.svg
				xmlns="http://www.w3.org/2000/svg"
				className="h-full w-full"
				viewBox="0 0 500 500"
			>
				<path d="M0 0h500v500H0z" style={{ fill: 'transparent' }} />

				{/* Small pink shape - animated */}
				<motion.path
					d="M216 274c-18-21-43-35-69-40l-9-2c-3-2-5-5-4-8 0-2 2-4 4-5 15-12 37-14 56-12 22 3 43 11 58 27s22 40 13 60l-7 10c-8 6-21 3-28-5-7-7-8-18-14-25Z"
					style={{
						pathLength: pathLength,
						fill: "transparent",
						stroke: "#cd6d43",
						strokeWidth: 3,
						strokeLinecap: "round"
					}}
				/>

				{/* Large dog body - animated */}
				<motion.path
					d={paths[pathIndex]}
					style={{
						pathLength: pathLength,
						fill: "transparent",
						stroke: "#000",
						strokeWidth: 3,
						strokeLinecap: "round"
					}}
				/>
			</motion.svg>
		</div>

	)
}
