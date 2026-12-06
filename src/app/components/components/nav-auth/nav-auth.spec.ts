import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NavAuth } from './nav-auth';

describe('NavAuth', () => {
  let component: NavAuth;
  let fixture: ComponentFixture<NavAuth>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavAuth],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(NavAuth);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
