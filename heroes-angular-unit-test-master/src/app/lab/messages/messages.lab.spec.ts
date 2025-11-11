import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { By } from '@angular/platform-browser';
import { MessagesForLab } from './messages.lab';
import { MessageService } from '../../services/message/message.service';

describe('2-message component testing:', () => {
	let fixture: ComponentFixture<MessagesForLab>, component: MessagesForLab

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [MessagesForLab],
			providers: [
				provideZonelessChangeDetection(),
				MessageService
			]
		})

		fixture = TestBed.createComponent(MessagesForLab)
		component = fixture.componentInstance
	})

	it('expect component template to be empty', () => {
		// initial message array is empty, so the container should not be in DOM
		fixture.detectChanges()
		expect(fixture.nativeElement.querySelector('#container')).toBeNull()
	})

		it('then expect div.msg to have the messages after setting it', () => {
			// add both messages before running change detection to avoid
			// ExpressionChangedAfterItHasBeenCheckedError
			component.messageService.add('msg 1')
			component.messageService.add('msg 2')
			fixture.detectChanges()

			const msgs = fixture.nativeElement.querySelectorAll('.msg')
			expect(msgs.length).toBe(2)
			expect(msgs[0].textContent).toContain('msg 1')
			expect(msgs[1].textContent).toContain('msg 2')
		})
})