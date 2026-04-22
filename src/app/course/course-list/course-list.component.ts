import { Component, OnInit } from '@angular/core';
import { Course } from '../course';
import { CourseService } from '../course.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-course-list',
  standalone: false,
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css',
})
export class CourseListComponent implements OnInit {
  courses: Array<Course> = [];

  constructor(private courseService: CourseService, private cdRef: ChangeDetectorRef) {}

  getCoursesList(): void {
    this.courseService.getCourses().subscribe((courses) => {
      this.courses = courses;
      this.cdRef.detectChanges();
    });
  }

  ngOnInit() {
    this.getCoursesList();
  }
}
