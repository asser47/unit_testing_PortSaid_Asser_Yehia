    import { provideHttpClient } from '@angular/common/http';
    import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
    import { TestBed } from '@angular/core/testing';
    import { provideZonelessChangeDetection } from '@angular/core';
    import { HeroServiceForLab } from './hero.lab.service';

    describe("3-hero service (http) testing:", () => {
        let service: HeroServiceForLab, httpTesting: HttpTestingController
        let heroesUrl = 'http://localhost:3000/heroes'
        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [
                    provideHttpClient(),
                    provideHttpClientTesting(),
                    provideZonelessChangeDetection()
                ]
            })

            httpTesting = TestBed.inject(HttpTestingController)
            service = TestBed.inject(HeroServiceForLab)
        })

        it("getHeroes function: send request and receive response successfully", () => {
            service.getHeroes().subscribe((data) => {
                expect(data).toHaveSize(2)
                expect(data[0].name).toBe('super man')
            })

            const req = httpTesting.expectOne(heroesUrl)
            expect(req.request.method).toBe('GET')

            req.flush([
                { id: 1, name: 'super man', strength: 30 },
                { id: 2, name: 'bat man', strength: 20 }
            ])
        })

        it("updateHero function: send request and receive response successfully", () => {
            const hero = { id: 2, name: 'wonder', strength: 40 }
            service.updateHero(hero).subscribe((res) => {
                expect(res).toEqual(hero)
            })

            const req = httpTesting.expectOne(heroesUrl)
            expect(req.request.method).toBe('PUT')
            expect(req.request.body).toEqual(hero)

            req.flush(hero)
        })

        afterEach(() => {
            httpTesting.verify()
        })
    })