import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoaderTyping } from './loader-typing';

describe('LoaderTyping', () => {
  let component: LoaderTyping;
  let fixture: ComponentFixture<LoaderTyping>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoaderTyping]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoaderTyping);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
