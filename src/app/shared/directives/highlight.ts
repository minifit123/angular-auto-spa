import { Directive, ElementRef, HostListener, Input, OnInit, Renderer2, inject } from '@angular/core';

@Directive({
  selector: '[autoHighlight]',
})
export class Highlight implements OnInit {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);

  @Input('autoHighlight') highlightColor = '#f5f7ff';

  ngOnInit(): void {
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'transform 0.2s ease, box-shadow 0.2s ease');
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(-3px) scale(1.015)');
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 10px 24px rgba(26, 35, 126, 0.14)');
    if (this.highlightColor) {
      this.renderer.setStyle(this.el.nativeElement, 'outline', `2px solid ${this.highlightColor}`);
    }
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.renderer.removeStyle(this.el.nativeElement, 'transform');
    this.renderer.removeStyle(this.el.nativeElement, 'box-shadow');
    this.renderer.removeStyle(this.el.nativeElement, 'outline');
  }
}
