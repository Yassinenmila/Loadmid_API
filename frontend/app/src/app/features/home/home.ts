import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Post {
  id: number;
  author: string;
  initials: string;
  time: string;
  content: string;
  likes: number;
  liked: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  newPostContent = '';
  searchQuery = '';

  posts: Post[] = [
    {
      id: 1,
      author: 'John Doe',
      initials: 'JD',
      time: 'Il y a 2 heures',
      content: 'Hello everyone! Welcome to my first post on SocialConnect. Excited to connect with you all! 🚀',
      likes: 4,
      liked: false
    }
  ];

  get filteredPosts(): Post[] {
    if (!this.searchQuery.trim()) return this.posts;
    const query = this.searchQuery.toLowerCase();
    return this.posts.filter(
      p => p.content.toLowerCase().includes(query) || p.author.toLowerCase().includes(query)
    );
  }

  addPost(): void {
    const content = this.newPostContent.trim();
    if (!content) return;

    this.posts.unshift({
      id: Date.now(),
      author: 'Moi',
      initials: 'MO',
      time: "À l'instant",
      content,
      likes: 0,
      liked: false
    });

    this.newPostContent = '';
  }

  toggleLike(post: Post): void {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
  }
}