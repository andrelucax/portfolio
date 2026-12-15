import { AfterViewInit, Component, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { TranslateService } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

@Component({
    selector: 'app-experience',
    templateUrl: './experience.component.html',
    styleUrl: './experience.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [NgTemplateOutlet, TranslatePipe, MatIconModule, MatChipsModule]
})
export class ExperienceComponent implements AfterViewInit, OnDestroy {
	constructor(private translate: TranslateService) { }

	get resumeUrl(): string {
		return `assets/resume-${this.translate.currentLang() || 'en'}.pdf`;
	}

	anchorX: number;
	anchorY: number;

	lastCalculedMouseX: number;
	lastCalculedMouseY: number;

	eyeAnimation = (e?: any) => {
		if (e) {
			const mouseX = e.clientX;
			this.lastCalculedMouseX = mouseX;
			const mouseY = e.clientY;
			this.lastCalculedMouseY = mouseY;
		}

		const angleDeg = this.angle(this.lastCalculedMouseX, this.lastCalculedMouseY, this.anchorX, this.anchorY);

		const eyes = document.querySelectorAll('.eye');
		eyes.forEach((eye: any) => {
			eye.style.transform = `rotate(${90 + angleDeg}deg)`;
		})
	}

	calcAnchor = (_?: any) => {
		const anchor = document.getElementById('anchor');
		const rekt = anchor!.getBoundingClientRect();
		this.anchorX = rekt.left + rekt.width/2;
		this.anchorY = rekt.top + rekt.height/2;

		this.eyeAnimation();
	}

	angle(cx: any, cy: any, ex: any, ey: any) {
		const dy = ey - cy;
		const dx = ex - cx;
		const rad = Math.atan2(dy, dx);
		const deg = rad * 180 / Math.PI;
		return deg;
	}

	ngAfterViewInit(): void {
		addEventListener('mousemove', this.eyeAnimation);
		addEventListener('resize', this.calcAnchor);
		addEventListener('scroll', this.calcAnchor);

		this.calcAnchor();
	}

	ngOnDestroy(): void {
		removeEventListener('mousemove', this.eyeAnimation);
		removeEventListener('resize', this.calcAnchor);
		removeEventListener('scroll', this.calcAnchor);
	}
}
