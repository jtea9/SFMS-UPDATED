# Success Foundation Montessori School - Result Management System

A comprehensive school management system with result upload, approval, and viewing functionality.

## 🚀 Features

### Admin Portal
- **Result Approval System** - Review and approve/reject staff-uploaded results
- **Student Management** - Add and manage student records
- **Staff Management** - Manage teaching staff profiles
- **Website Management** - Upload images and manage content
- **Applications Review** - Handle admission and exam applications

### Staff Portal
- **Result Upload** - Upload student results for admin approval
- **Student Management** - View assigned students
- **Dashboard Analytics** - Track activities and performance

### Student Portal
- **View Results** - Access approved academic results only
- **Performance Analytics** - View grades, averages, and statistics
- **Account Information** - Check balance and personal details

## 🔐 Login Credentials

### Admin Login (`/admin-login`)
- **Username:** `admin`
- **Password:** `admin123`

### Staff Login (`/staff-login`)
- **Username:** `staff`
- **Password:** `staff123`

### Student Login (`/student-login`)
- **Registration Number:** `SFMS2024001`

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sfms-result-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🎯 Result System Workflow

1. **Staff** uploads student results → Status: `pending`
2. **Admin** reviews pending results → Approve/Reject
3. **Students** can only view `approved` results

## 🎨 Design Features

- **School-themed colors** (Navy, Blue, Gold)
- **Professional animations** and hover effects
- **Mobile-responsive** design
- **Consistent branding** across all portals

## 🔧 Technologies Used

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Lucide React** for icons
- **Vite** for development
- **LocalStorage** for data persistence

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🚀 Production Build

```bash
npm run build
npm run preview
```

## 📞 Testing Instructions

1. **Test Admin Portal:**
   - Go to `/admin-login`
   - Login with `admin` / `admin123`
   - Navigate to "Approve Results" tab
   - Approve/reject pending results

2. **Test Staff Portal:**
   - Go to `/staff-login`
   - Login with `staff` / `staff123`
   - Navigate to "Upload Results" tab
   - Upload new student results

3. **Test Student Portal:**
   - Go to `/student-login`
   - Login with `SFMS2024001`
   - View approved results only

## 🎯 Key Features Working

✅ **Authentication System** - All login portals working
✅ **Result Upload** - Staff can upload results
✅ **Result Approval** - Admin can approve/reject results
✅ **Result Viewing** - Students see approved results only
✅ **Data Persistence** - Uses localStorage for demo
✅ **Professional UI** - School-themed design
✅ **Mobile Responsive** - Works on all devices

---

**Success Foundation Montessori School** - Building Competent and Incorruptible Leaders Through Excellence in Education