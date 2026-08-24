import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface HelpTopic {
  title: string;
  description: string;
  route: string;
  linkText: string;
  icon: string;
}

@Component({
  selector: 'app-help',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './help.html',
  styleUrl: './help.css'
})
export class Help {

  searchTerm = '';

  helpTopics: HelpTopic[] = [
    {
      title: 'Dashboard',
      description:
        'View active missions, readiness, critical risks, resource utilization, and upcoming mission activity.',
      route: '/dashboard',
      linkText: 'Go to Dashboard',
      icon: '▦'
    },
    {
      title: 'Missions',
      description:
        'Track mission status, readiness, ownership, priority, and operational progress.',
      route: '/missions',
      linkText: 'View Missions',
      icon: '◎'
    },
    {
      title: 'Resources',
      description:
        'Monitor personnel, equipment, funding, availability, utilization, and mission assignments.',
      route: '/resources',
      linkText: 'View Resources',
      icon: '◫'
    },
    {
      title: 'Risks',
      description:
        'Review operational risks, probability, impact, mitigation plans, ownership, and escalations.',
      route: '/risks',
      linkText: 'View Risks',
      icon: '!'
    },
    {
      title: 'Timeline',
      description:
        'Track milestones, reviews, deployments, deadlines, meetings, and other mission events.',
      route: '/timeline',
      linkText: 'View Timeline',
      icon: '◷'
    },
    {
      title: 'Reports',
      description:
        'Review mission performance, readiness, risks, resources, budgets, and after-action findings.',
      route: '/reports',
      linkText: 'View Reports',
      icon: '▤'
    },
    {
      title: 'Team',
      description:
        'Review team assignments, utilization, availability, skills, and mission coverage.',
      route: '/team',
      linkText: 'View Team',
      icon: '♙'
    }
  ];

  get filteredTopics(): HelpTopic[] {
    const term = this.searchTerm
      .trim()
      .toLowerCase();

    if (!term) {
      return this.helpTopics;
    }

    return this.helpTopics.filter(topic =>
      topic.title
        .toLowerCase()
        .includes(term) ||
      topic.description
        .toLowerCase()
        .includes(term)
    );
  }

  clearSearch(): void {
    this.searchTerm = '';
  }
}