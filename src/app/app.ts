import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GoogleGenerativeAI, HarmBlockThreshold, HarmCategory } from '@google/generative-ai';
import { environment } from '../environments/environment.development';
const googleGenAI = new GoogleGenerativeAI(environment.API_KEY);
const generationConfig = {
  temperature: 0.9,
  top_p: 1,
  top_k: 32,
  maxOutputTokens: 100, // limit output
};
const model = googleGenAI.getGenerativeModel({
  model: 'gemini-3-flash-preview', // or 'gemini-1.5-flash'
  ...generationConfig,
});
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gemini-angular-moderno-2');

  result = signal('')


  ngOnInit(): void {
    this.TestGemini()
  }

  async TestGemini() {
    // Model initialisation missing for brevity

    const prompt = 'Que sabes sobre colombia?';
    const result = await model.generateContent(prompt);
    const response = await result.response;
    console.log(response.text());
    this.result.set(response.text())
  }


}
