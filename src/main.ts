import { APP_INITIALIZER, provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { SvgIconStartupService } from './app/services/svg-icon-startup.service';
import { TranslateStartupService } from './app/services/translate-startup.service';
import { ConsoleGreetingsService } from './app/services/console-greetings.service';

bootstrapApplication(AppComponent, {
	providers: [
		provideZoneChangeDetection(),
		provideRouter(routes),
		provideTranslateService({
			loader: provideTranslateHttpLoader({
				prefix: './assets/i18n/',
				suffix: '.json',
				failOnError: true,
			}),
			fallbackLang: 'en',
		}),
		{
			provide: APP_INITIALIZER,
			useFactory: (service: SvgIconStartupService) => () => service.init(),
			deps: [SvgIconStartupService],
			multi: true,
		},
		{
			provide: APP_INITIALIZER,
			useFactory: (service: TranslateStartupService) => () => service.init(),
			deps: [TranslateStartupService],
			multi: true,
		},
		{
			provide: APP_INITIALIZER,
			useFactory: (service: ConsoleGreetingsService) => () => service.init(),
			deps: [ConsoleGreetingsService],
			multi: true,
		},
		provideHttpClient(withXhr(), withInterceptorsFromDi()),
	],
}).catch(err => console.error(err));
