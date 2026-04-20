<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ page import="java.util.*" %>
<%
    // 1. Get the global application scope to store our list of users in memory
    List<Map<String, String>> users = (List<Map<String, String>>) application.getAttribute("userList");
    
    // If the list doesn't exist yet, create it
    if (users == null) {
        users = new ArrayList<>();
        application.setAttribute("userList", users);
    }

    // 2. Fetch parameters sent via the AJAX POST request
    String name = request.getParameter("name");
    String email = request.getParameter("email");

    // 3. If data was sent and isn't empty, add the new user to our list
    if (name != null && email != null && !name.trim().isEmpty() && !email.trim().isEmpty()) {
        Map<String, String> newUser = new HashMap<>();
        newUser.put("name", name);
        newUser.put("email", email);
        users.add(newUser);
    }

    // 4. Generate the HTML response (Table Rows) to send back to the AJAX script
    if (users.isEmpty()) {
        out.print("<tr><td colspan='2'>No users found. Add one above!</td></tr>");
    } else {
        for (Map<String, String> user : users) {
            out.print("<tr>");
            out.print("<td>" + user.get("name") + "</td>");
            out.print("<td>" + user.get("email") + "</td>");
            out.print("</tr>");
        }
    }
%>