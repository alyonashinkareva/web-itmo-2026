<#import "commons.ftlh" as c>

<@c.page>
    <#if userPageData??>
        <div class="users datatable">
            <div class="caption">User</div>
            <table>
                <tbody>
                <tr><th>Id</th><td>${userPageData.id}</td></tr>
                <tr><th>Login</th><td>${userPageData.login}</td></tr>
                <tr><th>Created</th><td>${userPageData.creationTime}</td></tr>
                </tbody>
            </table>
        </div>
    <#else>
        No such user
    </#if>
</@c.page>
