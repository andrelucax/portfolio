import { Component, ChangeDetectionStrategy } from '@angular/core';
import { LayoutComponent } from './components/layout/layout.component';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [LayoutComponent]
})
export class AppComponent {
}
