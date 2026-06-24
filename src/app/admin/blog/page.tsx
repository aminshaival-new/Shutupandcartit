"use client";
import { useState } from "react";
import Image from "next/image";
import { Plus, Edit2, Eye, Trash2, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { BLOG_POSTS } from "@/lib/demo-data";
import { getTimeAgo } from "@/lib/utils";

export default function AdminBlogPage() {
  const [posts, setPosts] = useState(BLOG_POSTS);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white">Blog</h1>
          <p className="text-[#9CA3AF] mt-1">{posts.length} articles published</p>
        </div>
        <Button size="md" icon={<Plus className="w-4 h-4" />}>New Post</Button>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="glass-card rounded-2xl p-5 flex gap-5 group hover:border-[rgba(255,107,53,0.2)] transition-all">
            <div className="relative w-28 h-20 rounded-xl overflow-hidden bg-[#141414] shrink-0">
              <Image src={post.cover_image} alt={post.title} fill className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="text-base font-bold text-white line-clamp-2">{post.title}</h3>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={post.published ? "success" : "warning"} size="sm">
                    {post.published ? "Published" : "Draft"}
                  </Badge>
                  {post.featured && <Badge variant="primary" size="sm">Featured</Badge>}
                </div>
              </div>
              <p className="text-sm text-[#9CA3AF] line-clamp-2 mb-3">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-[#9CA3AF]">
                <span>{post.author.name}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.read_time}min read</span>
                <span>{getTimeAgo(post.created_at)}</span>
                <span>{post.category}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <button className="p-2 text-[#9CA3AF] hover:text-white hover:bg-white/10 rounded-lg transition-all">
                <Eye className="w-4 h-4" />
              </button>
              <button className="p-2 text-[#9CA3AF] hover:text-white hover:bg-white/10 rounded-lg transition-all">
                <Edit2 className="w-4 h-4" />
              </button>
              <button className="p-2 text-[#9CA3AF] hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
