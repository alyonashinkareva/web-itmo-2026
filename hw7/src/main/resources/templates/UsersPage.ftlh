<#import "commons.ftlh" as c>
<#import "/spring.ftl" as spring>

<@c.page>
    <div class="users datatable">
        <div class="caption">User</div>
        <table>
            <thead>
            <tr>
                <th>Id</th>
                <th>Login</th>
                <th>Created</th>
                <#if admin><th>Actions</th></#if>
            </tr>
            </thead>
            <tbody>
            <#if users?size==0>
                <tr class="noData">
                    <td colspan="${admin?then(4, 3)}">
                        No data
                    </td>
                </tr>
            <#else>
                <#list users as user>
                <tr>
                    <td class="id">${user.id}</td>
                    <td class="login">${user.login}</td>
                    <td class="creationTime">${user.creationTime}</td>
                    <#if admin>
                    <td class="actions">
                        <form method="post" action="<@spring.url '/users/disabled'/>" style="display: inline">
                            <input type="hidden" name="userId" value="${user.id}"/>
                            <input type="hidden" name="disabled" value="${(!user.disabled)?string('true', 'false')}"/>
                            <button type="submit">${user.disabled?then('Enable', 'Disable')}</button>
                        </form>
                    </td>
                    </#if>
                </tr>
                </#list>
            </#if>
            </tbody>
        </table>
    </div>
</@c.page>
