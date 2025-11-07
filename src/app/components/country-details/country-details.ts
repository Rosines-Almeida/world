import { AsyncPipe, CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError, distinctUntilChanged, filter, map, switchMap, tap } from 'rxjs/operators';
import { CountryDetailModel } from '../../core/models/country.model';
import { CountriesService } from '../../core/service/countries'; 
import { InfoCardComponent } from "../../shared/components/info-card/info-card"; 
import { CurrenciesPipe, LanguagesPipe, Button } from '../../shared/components';
// import { SharedModule } from '../../shared/modulo/shared-module';
// import { 
//   Landmark, Users, Map, Globe, Languages, CircleDollarSign, Clock, MapPin, 
//   LucideAngularModule
// } from 'lucide-angular';

@Component({
  selector: 'app-country-details',
  standalone: true,
  imports: [
    AsyncPipe,
    InfoCardComponent,
    CurrenciesPipe,
    LanguagesPipe,
    CommonModule,
    Button
],
  templateUrl: './country-details.html',
  styleUrl: './country-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryDetailsComponent {
  country$!: Observable<CountryDetailModel | undefined>;
  isLoading = true;
  errorMessage = '';
  
country: any;
  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly countryServices: CountriesService
  ) {}

  ngOnInit(): void {
    this.country$ = this.route.paramMap.pipe(
      map(params => params.get('cca3')),
      filter((code): code is string => !!code),
      distinctUntilChanged(),
      tap(() => {
        this.isLoading = true;
        this.errorMessage = '';
      }),
      switchMap(code => {
        return this.countryServices.getCountryByCode(code).pipe(
          tap(country => {
            this.isLoading = false;
            if (!country) {
              this.goToNotFound();
            }
          }),
          catchError((error) => {
            this.isLoading = false;
            this.errorMessage = 'Erro ao carregar país';
            this.goToNotFound();
            return of(undefined);
          })
        );
      })
    );
  }

  public back(): void {
    this.router.navigate(['/']);
  }

  private goToNotFound(): void {
    console.log('País não encontrado, navegando para not-found');
    this.router.navigate(['/not-found']);
  }

 public openGoogleMaps(url?: string): void {
  // A API já retorna a URL completa, só abrir numa nova aba
  window.open(url, '_blank', 'noopener,noreferrer');
}
}