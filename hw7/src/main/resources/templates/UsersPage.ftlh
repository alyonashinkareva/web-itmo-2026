<#import "commons.ftlh" as c>
<#import "/spring.ftl" as spring>
<#assign canManage = user?? && user.admin && !user.disabled>

<@c.page>
    <div class="users datatable">
        <div class="caption">User</div>
        <table>
            <thead>
            <tr>
                <th>Id</th>
                <th>Login</th>
                <th>Created</th>
                <#if canManage>
                    <th>Actions</th>
                </#if>
            </tr>
            </thead>
            <tbody>
            <#if users?size==0>
                <tr class="noData">
                    <td colspan="${canManage?then(4, 3)}">
                        No data
                    </td>
                </tr>
            <#else>
                <#list users as listedUser>
                    <tr>
                        <td class="id">${listedUser.id}</td>
                        <td class="login">${listedUser.login}</td>
                        <td class="creationTime">${listedUser.creationTime}</td>

                        <#if canManage>
                            <td>
                                <button type="submit"
                                        form="user-status-form"
                                        data-user-id="${listedUser.id?c}"
                                        data-disabled="${listedUser.disabled?then('false', 'true')}">
                                    ${listedUser.disabled?then('Enable', 'Disable')}
                                </button>
                            </td>
                        </#if>
                    </tr>
                </#list>
            </#if>
            </tbody>
        </table>
    </div>
    <#if canManage>
        <form id="user-status-form" method="post" action="<@spring.url '/users'/>" hidden>
            <input type="hidden" name="userId">
            <input type="hidden" name="disabled">
        </form>
    </#if>
</@c.page>
