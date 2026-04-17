import { Component } from '@angular/core';

@Component({
  selector: 'app-upload-pdf',
  templateUrl: './upload-pdf.component.html'
})
export class UploadPdfComponent {

  files: File[] = [];
  error: string = '';

  onFileChange(event: any) {
    const selectedFiles: FileList = event.target.files;

    this.error = '';
    this.files = [];

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      if (file.type !== 'application/pdf') {
        this.error = 'Only PDF files are allowed';
        return;
      }
      this.files.push(file);
    }
    if (this.files.length < 5) {
      this.error = 'Minimum 5 PDF files required';
    }
  }

  submit() {
    if (this.files.length < 5) {
      this.error = 'Please upload at least 5 PDFs';
      return;
    }

    const formData = new FormData();

    this.files.forEach((file, index) => {
      formData.append(`pdf${index + 1}`, file);
    });
    console.log('Submitting PDFs:');
    formData.forEach((value, key) => {
      console.log(key, value);
    });
  }
}