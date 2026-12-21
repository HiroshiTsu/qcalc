# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,723、ページの関数の一番上の関数 1,564、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22137 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29858 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28919 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23510 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21881 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4966 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26779 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24927 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15714 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33284 | 202 | settings | 0520-settings.js |
| liquidPaint | 20967 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24147 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8558 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPlot | 12927 | 189 | sliders (1.15.0) | 0190-sliders.js |
| openPhysicsTool | 31562 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19961 | 177 | 3D plot | 0300-3d-plot-2.js |
| build3d | 18295 | 176 | 3D plot | 0290-3d-plot-1.js |
| compute3d | 19054 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15937 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20759 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30592 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28525 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25232 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31320 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16501 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10768 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15461 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15216 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13584 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20433 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10916 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1439 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2429 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27009 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1337 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10291 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1446 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1935 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2170 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25405 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7715 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2394 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25533 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28798 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1443 | 45 | 2 | keepLine, releaseKept |
| histSel | 1419 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1448 | 7 | 2 | liveCell, liveCellOff |
| page | 1730 | 7 | 2 | setPage, settingsChanged |
| sugData | 11793 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35351 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1419 | 4 | 2 | closeNews, showNews |
| memory | 1421 | 4 | 2 | memAdd, memOp |
| fromBand | 1449 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 470 | 3 | 2 | ansAgain, ansBack |
| committing | 4943 | 3 | 2 | commit, commitWork |
| stopping | 4943 | 3 | 2 | commit, commitWork |
| skinTip | 35416 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1419 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1448 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1519 | 2 | 2 | autoFold, foldKeys |
| refitT | 619 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 683 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1419 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1447 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4943 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11255 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11793 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11793 | 1 | 2 | keepLine, updateSuggest |
| histImport | 34080 | 1 | 2 | clearHistImport, importHistory |
| S | 651 | 79 | 1 | openSettings |
| NF | 722 | 46 | 1 | applyNumFmt |
| commaMode | 722 | 36 | 1 | applyNumFmt |
| engineReady | 2997 | 11 | 1 | startEngine |
| ansNos | 1354 | 8 | 1 | setAnsNos |
| PRO | 930 | 6 | 1 | proChanged |
| keysFolded | 1979 | 6 | 1 | foldKeys |
| dualKeys | 1935 | 5 | 1 | applyDualKeys |
| histTouching | 1462 | 4 | 1 | histTouchEnd |
| rpnKeys | 1888 | 4 | 1 | buildKeypad |
| digitsSeen | 26224 | 4 | 1 | digitsMark |
| histReveal | 1452 | 3 | 1 | revealHistLine |
| pinch | 1579 | 3 | 1 | bindPinch |
| olderJob | 7715 | 3 | 1 | renderHistory |
| engineName | 33587 | 3 | 1 | startEngine |
| toastTimer | 311 | 2 | 1 | toast |
| ansFromPage | 480 | 2 | 1 | setAnsFromPage |
| liveRes | 1447 | 2 | 1 | showPreview |
| progEl | 2107 | 2 | 1 | progBand |
| previewTimer | 2997 | 2 | 1 | exprChanged |
| busyTimer | 4943 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 296 | 1 | — | 0020-helpers.js |
| trf | 299 | 1 | — | 0020-helpers.js |
| debounce | 304 | 1 | — | 0020-helpers.js |
| vibrate | 305 | 1 | — | 0020-helpers.js |
| own | 309 | 1 | — | 0020-helpers.js |
| toast | 314 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 327 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 332 | 4 | — | 0020-helpers.js |
| copyText | 338 | 4 | — | 0020-helpers.js |
| openUrl | 342 | 4 | — | 0020-helpers.js |
| manualLang | 356 | 1 | — | 0020-helpers.js |
| manualUrl | 357 | 1 | — | 0020-helpers.js |
| manualPdf | 358 | 1 | — | 0020-helpers.js |
| loadManual | 359 | 11 | — | 0020-helpers.js |
| openManualWeb | 371 | 4 | — | 0020-helpers.js |
| openManual | 376 | 13 | — | 0020-helpers.js |
| renderManual | 389 | 32 | — | 0020-helpers.js |
| manualGo | 421 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 486 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 597 | 1 | — | 0040-settings.js |
| clampText | 598 | 1 | — | 0040-settings.js |
| textFactor | 599 | 1 | — | 0040-settings.js |
| textScale | 600 | 1 | — | 0040-settings.js |
| histScale | 601 | 1 | — | 0040-settings.js |
| wrapMode | 609 | 1 | — | 0040-settings.js |
| wrapChars | 610 | 1 | — | 0040-settings.js |
| applyWrap | 611 | 5 | — | 0040-settings.js |
| applyTextSize | 620 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 636 | 5 | refitT | 0040-settings.js |
| setTextFactor | 643 | 8 | — | 0040-settings.js |
| saveSettings | 684 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 704 | 4 | — | 0050-number-format.js |
| localeFormat | 711 | 11 | — | 0050-number-format.js |
| groupLike | 729 | 14 | — | 0050-number-format.js |
| applyNumFmt | 744 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 763 | 13 | — | 0050-number-format.js |
| isDigit | 776 | 1 | — | 0050-number-format.js |
| ungroupDots | 782 | 4 | — | 0050-number-format.js |
| toInternal | 786 | 10 | — | 0050-number-format.js |
| toDisplay | 797 | 8 | — | 0050-number-format.js |
| mathSource | 810 | 13 | — | 0050-number-format.js |
| commaMath | 824 | 17 | — | 0050-number-format.js |
| decSign | 842 | 1 | — | 0050-number-format.js |
| digitSpaces | 854 | 20 | — | 0050-number-format.js |
| groupedRun | 877 | 11 | — | 0050-number-format.js |
| formatProblem | 889 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 931 | 8 | — | 0060-pro.js |
| proOffered | 939 | 1 | — | 0060-pro.js |
| hasPro | 940 | 1 | — | 0060-pro.js |
| proGate | 1011 | 6 | — | 0060-pro.js |
| maxPrecision | 1017 | 1 | — | 0060-pro.js |
| try3dLeft | 1027 | 4 | — | 0060-pro.js |
| can3d | 1031 | 1 | — | 0060-pro.js |
| may3d | 1033 | 1 | — | 0060-pro.js |
| open3dOk | 1035 | 6 | — | 0060-pro.js |
| startTry3d | 1041 | 6 | — | 0060-pro.js |
| endTry3d | 1048 | 7 | — | 0060-pro.js |
| showTry3d | 1055 | 1 | — | 0060-pro.js |
| trycadLeft | 1060 | 1 | — | 0060-pro.js |
| trycadMark | 1064 | 1 | — | 0060-pro.js |
| trycadWasOn | 1065 | 1 | — | 0060-pro.js |
| cadOk | 1066 | 12 | — | 0060-pro.js |
| endTrycad | 1078 | 6 | — | 0060-pro.js |
| left3d | 1086 | 6 | — | 0060-pro.js |
| reviewApi | 1116 | 4 | — | 0060-pro.js |
| reviewRec | 1120 | 1 | — | 0060-pro.js |
| installTime | 1128 | 6 | — | 0060-pro.js |
| reviewWhy | 1135 | 17 | — | 0060-pro.js |
| reviewMoment | 1153 | 6 | — | 0060-pro.js |
| askReview | 1159 | 6 | — | 0060-pro.js |
| reviewNote | 1165 | 1 | — | 0060-pro.js |
| noteUse | 1171 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1176 | 8 | — | 0060-pro.js |
| reviewDone | 1185 | 7 | — | 0060-pro.js |
| decimalsOnly | 1199 | 1 | — | 0060-pro.js |
| optsFor | 1200 | 4 | — | 0060-pro.js |
| addNotes | 1207 | 4 | — | 0060-pro.js |
| exactBeside | 1214 | 4 | — | 0060-pro.js |
| plainerForms | 1218 | 16 | — | 0060-pro.js |
| engineOpts | 1234 | 7 | — | 0060-pro.js |
| timeLimit | 1244 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1262 | 14 | — | 0070-history.js |
| histLineCheck | 1302 | 16 | — | 0070-history.js |
| validAnsNo | 1318 | 1 | — | 0070-history.js |
| histNoOf | 1336 | 1 | — | 0070-history.js |
| numberLines | 1339 | 6 | histNo | 0070-history.js |
| ansSkip | 1353 | 1 | — | 0070-history.js |
| setAnsNos | 1362 | 4 | ansNos | 0070-history.js |
| ansOf | 1368 | 13 | — | 0070-history.js |
| ansFollowHistory | 1383 | 12 | — | 0070-history.js |
| ansNowIndex | 1396 | 6 | — | 0070-history.js |
| saveHistoryNow | 1409 | 1 | — | 0070-history.js |
| trimHistory | 1412 | 6 | — | 0070-history.js |
| clip | 1424 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1473 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1479 | 1 | — | 0080-elements-1.js |
| histUser | 1480 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1481 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1507 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1522 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1533 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1555 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1561 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1580 | 1 | — | 0080-elements-1.js |
| pinchApply | 1583 | 9 | — | 0080-elements-1.js |
| freezeLong | 1596 | 9 | — | 0080-elements-1.js |
| thawLong | 1605 | 1 | — | 0080-elements-1.js |
| bindPinch | 1606 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1716 | 1 | — | 0080-elements-1.js |
| makeKey | 1755 | 44 | — | 0080-elements-1.js |
| bindPress | 1802 | 26 | — | 0080-elements-1.js |
| openVarPop | 1831 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1845 | 1 | — | 0080-elements-1.js |
| symPage | 1849 | 22 | — | 0080-elements-1.js |
| symFields | 1872 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1889 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1937 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1960 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1961 | 12 | — | 0080-elements-1.js |
| foldKeys | 1980 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1996 | 35 | — | 0080-elements-1.js |
| setPage | 2031 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2044 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2057 | 9 | — | 0080-elements-1.js |
| progOn | 2077 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2078 | 4 | — | 0080-elements-1.js |
| progType | 2083 | 7 | — | 0080-elements-1.js |
| progInt | 2091 | 5 | — | 0080-elements-1.js |
| progParts | 2096 | 11 | — | 0080-elements-1.js |
| progBand | 2108 | 10 | progEl | 0080-elements-1.js |
| progSave | 2118 | 1 | — | 0080-elements-1.js |
| rpnClean | 2134 | 9 | — | 0080-elements-1.js |
| rpnItem | 2144 | 8 | — | 0080-elements-1.js |
| rpnLine | 2153 | 1 | — | 0080-elements-1.js |
| rpnFill | 2155 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2162 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2169 | 1 | — | 0080-elements-1.js |
| rpnSave | 2171 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2172 | 1 | — | 0080-elements-1.js |
| rpnKey | 2176 | 7 | — | 0080-elements-1.js |
| rpnArg | 2186 | 14 | — | 0080-elements-1.js |
| rpnWork | 2203 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2213 | 1 | — | 0080-elements-1.js |
| rpnTake | 2214 | 15 | — | 0080-elements-1.js |
| rpnOp | 2229 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2254 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2265 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2276 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2282 | 7 | — | 0080-elements-1.js |
| rpnShown | 2293 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2306 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2337 | 6 | — | 0080-elements-1.js |
| progRefresh | 2344 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2349 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2395 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2400 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2418 | 8 | — | 0080-elements-1.js |
| tgt | 2430 | 1 | — | 0080-elements-1.js |
| targetChanged | 2431 | 1 | — | 0080-elements-1.js |
| boxSelected | 2433 | 1 | — | 0080-elements-1.js |
| insert | 2434 | 32 | — | 0080-elements-1.js |
| naturalKey | 2471 | 17 | — | 0080-elements-1.js |
| naturalMove | 2490 | 11 | — | 0080-elements-1.js |
| mlOn | 2508 | 1 | — | 0080-elements-1.js |
| mlLoad | 2509 | 10 | — | 0080-elements-1.js |
| mlSetup | 2520 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2549 | 1 | — | 0080-elements-1.js |
| mlFromField | 2552 | 12 | — | 0080-elements-1.js |
| mlChanged | 2565 | 12 | — | 0080-elements-1.js |
| mlTidy | 2580 | 5 | — | 0080-elements-1.js |
| mlWords | 2586 | 5 | — | 0080-elements-1.js |
| mlTeX | 2596 | 15 | — | 0080-elements-1.js |
| mlInsert | 2612 | 11 | — | 0080-elements-1.js |
| mlAction | 2624 | 9 | — | 0080-elements-1.js |
| action | 2633 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2723 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2841 | 14 | — | 0080-elements-1.js |
| autosize | 2855 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2877 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2884 | 15 | — | 0080-elements-1.js |
| revealX | 2899 | 15 | — | 0080-elements-1.js |
| focusExpr | 2914 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2932 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2964 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2980 | 7 | — | 0090-elements-2.js |
| normalizeField | 2987 | 7 | — | 0090-elements-2.js |
| noteField | 3004 | 9 | — | 0090-elements-2.js |
| stepField | 3013 | 13 | — | 0090-elements-2.js |
| syncTyping | 3028 | 1 | — | 0090-elements-2.js |
| exprChanged | 3029 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3050 | 1 | — | 0090-elements-2.js |
| updateMathView | 3054 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3084 | 8 | — | 0090-elements-2.js |
| mathMarks | 3095 | 9 | — | 0090-elements-2.js |
| naturalSource | 3107 | 8 | — | 0090-elements-2.js |
| revealAt | 3115 | 10 | — | 0090-elements-2.js |
| revealIn | 3126 | 5 | — | 0090-elements-2.js |
| inputNotes | 3160 | 72 | — | 0090-elements-2.js |
| withNotes | 3233 | 10 | — | 0090-elements-2.js |
| previewFor | 3245 | 25 | — | 0090-elements-2.js |
| runPreview | 3270 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3307 | 16 | — | 0090-elements-2.js |
| shownText | 3324 | 6 | — | 0090-elements-2.js |
| displayResult | 3330 | 6 | — | 0090-elements-2.js |
| copyResultText | 3338 | 5 | — | 0090-elements-2.js |
| latexOf | 3346 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3380 | 20 | — | 0090-elements-2.js |
| ungroupText | 3402 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3408 | 4 | — | 0090-elements-2.js |
| resultText | 3412 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3423 | 40 | — | 0090-elements-2.js |
| supText | 3476 | 1 | — | 0090-elements-2.js |
| topApprox | 3478 | 13 | — | 0090-elements-2.js |
| resultLines | 3492 | 7 | — | 0090-elements-2.js |
| hasUnits | 3500 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3505 | 7 | — | 0090-elements-2.js |
| numberNodes | 3515 | 41 | — | 0090-elements-2.js |
| plainInto | 3557 | 13 | — | 0090-elements-2.js |
| groupText | 3576 | 14 | — | 0090-elements-2.js |
| mathWords | 3594 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3658 | 8 | — | 0090-elements-2.js |
| mjLoad | 3672 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3692 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3729 | 7 | — | 0090-elements-2.js |
| showResult | 3736 | 20 | — | 0090-elements-2.js |
| fitLines | 3758 | 27 | — | 0090-elements-2.js |
| mathResult | 3791 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3931 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3932 | 6 | — | 0090-elements-2.js |
| endsOpen | 3939 | 1 | — | 0090-elements-2.js |
| localMessage | 3940 | 13 | — | 0090-elements-2.js |
| sayable | 3961 | 1 | — | 0090-elements-2.js |
| POLE | 3962 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3963 | 1 | — | 0090-elements-2.js |
| typedCall | 3965 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3976 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3989 | 1 | — | 0100-giac-1.js |
| casKind | 3990 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4009 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4021 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4031 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4041 | 10 | — | 0100-giac-1.js |
| casHint | 4053 | 13 | — | 0100-giac-1.js |
| casLoad | 4069 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4073 | 9 | — | 0100-giac-1.js |
| casFailText | 4084 | 1 | — | 0100-giac-1.js |
| casPlain | 4091 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4092 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4097 | 6 | — | 0100-giac-1.js |
| casSame | 4105 | 5 | — | 0100-giac-1.js |
| casNum | 4126 | 6 | — | 0100-giac-1.js |
| casClose | 4134 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4139 | 1 | — | 0100-giac-1.js |
| listOf | 4140 | 1 | — | 0100-giac-1.js |
| casCheck | 4141 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4249 | 5 | — | 0100-giac-1.js |
| casDefinite | 4259 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4311 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4343 | 23 | — | 0100-giac-1.js |
| topSplit | 4367 | 9 | — | 0100-giac-1.js |
| casAngled | 4382 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4388 | 12 | — | 0100-giac-1.js |
| casTry | 4400 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4535 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4554 | 65 | — | 0100-giac-1.js |
| topArgs | 4620 | 10 | — | 0100-giac-1.js |
| engineForm | 4634 | 77 | — | 0100-giac-1.js |
| exactAgain | 4722 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4733 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4770 | 15 | — | 0100-giac-1.js |
| quantityName | 4785 | 1 | — | 0100-giac-1.js |
| dimText | 4787 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4799 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4804 | 25 | — | 0100-giac-1.js |
| showPreview | 4837 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4849 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4850 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4851 | 36 | — | 0100-giac-1.js |
| inchHint | 4890 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4901 | 1 | — | 0100-giac-1.js |
| symbolNote | 4904 | 20 | — | 0100-giac-1.js |
| inchNote | 4924 | 11 | — | 0100-giac-1.js |
| cutMessage | 4936 | 6 | — | 0100-giac-1.js |
| commit | 4954 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4966 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5231 | 1 | — | 0100-giac-1.js |
| keptStale | 5232 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5234 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5238 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5245 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5289 | 19 | — | 0100-giac-1.js |
| releaseKept | 5310 | 31 | kept | 0100-giac-1.js |
| keptCut | 5346 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5394 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5417 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5427 | 16 | — | 0100-giac-1.js |
| definitionMade | 5443 | 27 | — | 0100-giac-1.js |
| setInput | 5470 | 8 | — | 0100-giac-1.js |
| ansResolved | 5484 | 13 | — | 0110-giac-2.js |
| ansAgain | 5502 | 22 | ansLater | 0110-giac-2.js |
| announce | 5547 | 7 | — | 0110-giac-2.js |
| formBoxes | 5580 | 1 | — | 0110-giac-2.js |
| cfRow | 5582 | 1 | — | 0110-giac-2.js |
| cfCol | 5583 | 1 | — | 0110-giac-2.js |
| cfOp | 5584 | 1 | — | 0110-giac-2.js |
| cfBig | 5585 | 1 | — | 0110-giac-2.js |
| cfT | 5586 | 1 | — | 0110-giac-2.js |
| cfLbl | 5587 | 1 | — | 0110-giac-2.js |
| textWidth | 5687 | 1 | — | 0110-giac-2.js |
| cfTeX | 5689 | 1 | — | 0110-giac-2.js |
| renderTeX | 5690 | 4 | — | 0110-giac-2.js |
| scanBox | 5698 | 11 | — | 0110-giac-2.js |
| boxText | 5710 | 5 | — | 0110-giac-2.js |
| isName | 5715 | 1 | — | 0110-giac-2.js |
| asUnknown | 5718 | 5 | — | 0110-giac-2.js |
| formUnknown | 5726 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5728 | 9 | — | 0110-giac-2.js |
| formVar | 5738 | 5 | — | 0110-giac-2.js |
| formValue | 5743 | 10 | — | 0110-giac-2.js |
| eqNames | 5754 | 4 | — | 0110-giac-2.js |
| countEq | 5758 | 1 | — | 0110-giac-2.js |
| formProblems | 5760 | 36 | — | 0110-giac-2.js |
| formMissing | 5797 | 9 | — | 0110-giac-2.js |
| openForm | 5807 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5928 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5990 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6014 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6064 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6068 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6103 | 7 | — | 0110-giac-2.js |
| showCellPos | 6110 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6115 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6143 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6153 | 1 | — | 0110-giac-2.js |
| buildEquations | 6154 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6188 | 2 | — | 0110-giac-2.js |
| removeEquation | 6190 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6201 | 6 | — | 0110-giac-2.js |
| eqSide | 6208 | 5 | — | 0110-giac-2.js |
| solveExpr | 6213 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6227 | 4 | — | 0110-giac-2.js |
| closeForm | 6231 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6243 | 4 | — | 0110-giac-2.js |
| focusBox | 6250 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6259 | 11 | — | 0110-giac-2.js |
| formEnter | 6273 | 17 | — | 0110-giac-2.js |
| formChanged | 6290 | 63 | — | 0110-giac-2.js |
| revealResult | 6357 | 14 | — | 0110-giac-2.js |
| formInsert | 6372 | 17 | — | 0110-giac-2.js |
| formCalculate | 6389 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6414 | 8 | — | 0110-giac-2.js |
| formRestore | 6422 | 8 | — | 0110-giac-2.js |
| formRemember | 6431 | 19 | — | 0110-giac-2.js |
| keepDraft | 6453 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6458 | 5 | — | 0110-giac-2.js |
| formStep | 6464 | 14 | — | 0110-giac-2.js |
| formClear | 6478 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6489 | 23 | — | 0110-giac-2.js |
| matrixCells | 6513 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6523 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6536 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6553 | 11 | — | 0110-giac-2.js |
| pasteValue | 6566 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6574 | 10 | — | 0110-giac-2.js |
| pastedValues | 6585 | 12 | — | 0110-giac-2.js |
| pasteText | 6599 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6605 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6672 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6681 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6710 | 27 | — | 0110-giac-2.js |
| parseBlock | 6737 | 17 | — | 0110-giac-2.js |
| formPaste | 6754 | 42 | — | 0110-giac-2.js |
| splitTop | 6798 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6809 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6852 | 8 | — | 0110-giac-2.js |
| hasX | 6866 | 1 | — | 0110-giac-2.js |
| hasVar | 6867 | 1 | — | 0110-giac-2.js |
| r6 | 6868 | 1 | — | 0110-giac-2.js |
| eqVars | 6869 | 4 | — | 0110-giac-2.js |
| formGraphable | 6873 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6893 | 11 | — | 0110-giac-2.js |
| around | 6904 | 1 | — | 0110-giac-2.js |
| pairText | 6905 | 1 | — | 0110-giac-2.js |
| formGraph | 6906 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6990 | 11 | — | 0120-giac-3.js |
| plotSystem | 7002 | 15 | — | 0120-giac-3.js |
| matrixRows | 7028 | 15 | — | 0120-giac-3.js |
| graphRoute | 7043 | 32 | — | 0120-giac-3.js |
| graphOf | 7075 | 23 | — | 0120-giac-3.js |
| graphLabel | 7099 | 2 | — | 0120-giac-3.js |
| plottable | 7106 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7115 | 1 | — | 0120-giac-3.js |
| beforeClose | 7117 | 4 | — | 0120-giac-3.js |
| selectBox | 7123 | 17 | — | 0120-giac-3.js |
| firstPart | 7142 | 5 | — | 0120-giac-3.js |
| referenceParts | 7158 | 5 | — | 0120-giac-3.js |
| referenceText | 7163 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7164 | 1 | — | 0120-giac-3.js |
| lineRefs | 7165 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7166 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7188 | 18 | — | 0120-giac-3.js |
| insertText | 7209 | 7 | — | 0120-giac-3.js |
| wrapValue | 7216 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7230 | 7 | — | 0120-giac-3.js |
| roundHowText | 7238 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7244 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7269 | 4 | — | 0120-giac-3.js |
| halfUlp | 7274 | 5 | — | 0120-giac-3.js |
| keptValue | 7286 | 7 | — | 0120-giac-3.js |
| applyUnc | 7295 | 10 | — | 0120-giac-3.js |
| settlePM | 7309 | 1 | — | 0120-giac-3.js |
| settleUnc | 7314 | 21 | — | 0120-giac-3.js |
| pmRight | 7353 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7354 | 1 | — | 0120-giac-3.js |
| lossKind | 7355 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7370 | 1 | — | 0120-giac-3.js |
| lossFound | 7373 | 17 | — | 0120-giac-3.js |
| settleLoss | 7392 | 31 | — | 0120-giac-3.js |
| lossPreview | 7425 | 6 | — | 0120-giac-3.js |
| decParts | 7433 | 6 | — | 0120-giac-3.js |
| sigDigits | 7440 | 1 | — | 0120-giac-3.js |
| roundSig | 7442 | 12 | — | 0120-giac-3.js |
| decAgree | 7455 | 7 | — | 0120-giac-3.js |
| curPrecision | 7463 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7467 | 1 | — | 0120-giac-3.js |
| ansBack | 7483 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7502 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7505 | 1 | — | 0120-giac-3.js |
| bigTried | 7506 | 1 | — | 0120-giac-3.js |
| hpGet | 7507 | 1 | — | 0120-giac-3.js |
| selUnc | 7511 | 5 | — | 0120-giac-3.js |
| lineUsable | 7517 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7519 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7523 | 5 | — | 0120-giac-3.js |
| refApprox | 7529 | 10 | — | 0120-giac-3.js |
| refineRefs | 7543 | 30 | — | 0120-giac-3.js |
| lineAgain | 7578 | 1 | — | 0120-giac-3.js |
| bigExact | 7579 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7621 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7633 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7639 | 4 | — | 0120-giac-3.js |
| insertResult | 7644 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7682 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7691 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7693 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7699 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7700 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7708 | 1 | — | 0120-giac-3.js |
| renderHistory | 7716 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7755 | 4 | — | 0120-giac-3.js |
| drawOlder | 7759 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7774 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7778 | 12 | — | 0120-giac-3.js |
| historyItem | 7791 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7854 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7880 | 16 | — | 0120-giac-3.js |
| oneItems | 7901 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7902 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7903 | 11 | — | 0120-giac-3.js |
| oneLines | 7914 | 14 | — | 0120-giac-3.js |
| edgeFade | 7930 | 6 | — | 0120-giac-3.js |
| fadeSel | 7940 | 1 | — | 0120-giac-3.js |
| fadesIn | 7941 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7954 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7963 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7989 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8040 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8041 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8049 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8083 | 89 | — | 0120-giac-3.js |
| functionOfX | 8175 | 8 | — | 0120-giac-3.js |
| outerParens | 8184 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8203 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8262 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8272 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8282 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8295 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8299 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8311 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8322 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8325 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8345 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8351 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8352 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8359 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8386 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8406 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8516 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8558 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8747 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8812 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8844 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8864 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9976 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9988 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10011 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10014 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10018 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10035 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10036 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10048 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10059 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10121 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10160 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10275 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10317 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10324 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10325 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10338 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10339 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10340 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10346 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10372 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10380 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10446 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10488 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10497 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10506 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10515 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10525 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10539 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10555 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10560 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10572 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10573 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10574 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10575 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10576 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10580 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10583 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10594 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10595 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10610 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10624 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10625 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10627 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10662 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10678 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10696 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10697 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10708 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10721 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10755 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10768 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10908 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10917 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10934 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10943 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10964 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10970 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10991 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10997 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11007 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11022 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11054 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11059 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11098 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11117 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11161 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11228 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11236 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11256 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11261 | 14 | — | 0160-examples.js |
| runStarter | 11275 | 6 | nextOpts | 0160-examples.js |
| useExample | 11423 | 5 | — | 0160-examples.js |
| openExamples | 11428 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11462 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11497 | 7 | — | 0170-catalogs.js |
| catName | 11541 | 1 | — | 0170-catalogs.js |
| openCatalog | 11660 | 73 | — | 0170-catalogs.js |
| catalogRow | 11733 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11766 | 11 | — | 0170-catalogs.js |
| useItem | 11777 | 5 | — | 0170-catalogs.js |
| unitText | 11819 | 5 | — | 0170-catalogs.js |
| loadSugData | 11824 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11831 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11859 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11875 | 15 | — | 0170-catalogs.js |
| unitsIn | 11892 | 14 | — | 0170-catalogs.js |
| unitNote | 11906 | 1 | — | 0170-catalogs.js |
| conversionChips | 11908 | 13 | — | 0170-catalogs.js |
| nameChips | 11923 | 40 | — | 0170-catalogs.js |
| unitCategory | 11964 | 4 | — | 0170-catalogs.js |
| showSuggest | 11968 | 11 | — | 0170-catalogs.js |
| applySuggest | 11980 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12001 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12041 | 62 | — | 0170-catalogs.js |
| argContext | 12108 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12126 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12161 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12189 | 1 | — | 0180-plot.js |
| topParts | 12191 | 12 | — | 0180-plot.js |
| topEquals | 12204 | 9 | — | 0180-plot.js |
| lineItems | 12216 | 28 | — | 0180-plot.js |
| equal2dKey | 12248 | 1 | — | 0180-plot.js |
| equal2dFor | 12249 | 9 | — | 0180-plot.js |
| plotItems | 12258 | 7 | — | 0180-plot.js |
| itemDefines | 12268 | 1 | — | 0180-plot.js |
| boxKind | 12281 | 1 | — | 0180-plot.js |
| tRange | 12283 | 1 | — | 0180-plot.js |
| sampleCurve | 12285 | 27 | — | 0180-plot.js |
| marchCells | 12314 | 48 | — | 0180-plot.js |
| gridAxis | 12362 | 1 | — | 0180-plot.js |
| computeImplicit | 12364 | 45 | — | 0180-plot.js |
| implicitWindow | 12410 | 8 | — | 0180-plot.js |
| shownExpr | 12421 | 1 | — | 0180-plot.js |
| setItems | 12422 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12462 | 1 | — | 0190-sliders.js |
| sliderLetters | 12464 | 13 | — | 0190-sliders.js |
| withSliders | 12478 | 4 | — | 0190-sliders.js |
| sliderOf | 12485 | 9 | — | 0190-sliders.js |
| sliderSet | 12494 | 5 | — | 0190-sliders.js |
| sliderNum | 12500 | 5 | — | 0190-sliders.js |
| sliderValues | 12505 | 5 | — | 0190-sliders.js |
| sliderShown | 12510 | 1 | — | 0190-sliders.js |
| sliderBox | 12513 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12639 | 22 | — | 0190-sliders.js |
| sliderGif | 12663 | 39 | — | 0190-sliders.js |
| frameWithBand | 12703 | 12 | — | 0190-sliders.js |
| closedCurve | 12717 | 6 | — | 0190-sliders.js |
| selfCrossings | 12729 | 35 | — | 0190-sliders.js |
| crossesItself | 12764 | 38 | — | 0190-sliders.js |
| overlapShare | 12805 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12841 | 1 | — | 0190-sliders.js |
| curveValue | 12842 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12856 | 23 | — | 0190-sliders.js |
| computeCurves | 12879 | 9 | — | 0190-sliders.js |
| curvesBox | 12889 | 8 | — | 0190-sliders.js |
| drawCurves | 12897 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12917 | 10 | — | 0190-sliders.js |
| openPlot | 12927 | 189 | — | 0190-sliders.js |
| openPlotWith | 13124 | 30 | — | 0190-sliders.js |
| askEngine | 13160 | 4 | — | 0190-sliders.js |
| numValue | 13168 | 4 | — | 0190-sliders.js |
| exactText | 13173 | 4 | — | 0190-sliders.js |
| applyPending | 13178 | 35 | — | 0190-sliders.js |
| compute | 13213 | 90 | — | 0190-sliders.js |
| autoView | 13303 | 50 | — | 0190-sliders.js |
| ctlRoom | 13354 | 4 | — | 0190-sliders.js |
| withoutRoom | 13359 | 5 | — | 0190-sliders.js |
| gifRoom | 13365 | 5 | — | 0190-sliders.js |
| niceStep | 13370 | 6 | — | 0190-sliders.js |
| engineNum | 13377 | 3 | — | 0190-sliders.js |
| fmt | 13381 | 7 | — | 0190-sliders.js |
| gridValues | 13390 | 8 | — | 0190-sliders.js |
| viewOk | 13399 | 4 | — | 0190-sliders.js |
| draw | 13403 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13514 | 27 | — | 0190-sliders.js |
| shortValue | 13543 | 10 | — | 0190-sliders.js |
| zoom | 13553 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13584 | 134 | — | 0190-sliders.js |
| showPoint | 13718 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13744 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13793 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13794 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13799 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13815 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13819 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13820 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13835 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13861 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13868 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13883 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13924 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13928 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13929 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13931 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13940 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13951 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13962 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13973 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13997 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14010 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14031 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14038 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14045 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14064 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14082 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14084 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14097 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14124 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14126 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14131 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14144 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14152 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14154 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14173 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14196 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14202 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14209 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14228 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14254 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14266 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14279 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14286 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14287 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14289 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14290 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14296 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14313 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14340 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14408 | 56 | — | 0230-area.js |
| syncAreaBox | 14465 | 8 | — | 0230-area.js |
| setAreaOpen | 14475 | 11 | — | 0230-area.js |
| revToggled | 14488 | 11 | — | 0230-area.js |
| revFailed | 14507 | 6 | — | 0230-area.js |
| revLit | 14513 | 1 | — | 0230-area.js |
| revTo3d | 14514 | 25 | — | 0230-area.js |
| revHint | 14541 | 5 | — | 0230-area.js |
| revReady | 14548 | 7 | — | 0230-area.js |
| buildShapes | 14559 | 27 | — | 0230-area.js |
| buildShapes2d | 14586 | 1 | — | 0230-area.js |
| drawShape2d | 14589 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14600 | 19 | — | 0230-area.js |
| areaG | 14619 | 1 | — | 0230-area.js |
| areaTyped | 14623 | 1 | — | 0230-area.js |
| areaPairChanged | 14624 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14691 | 16 | — | 0230-area.js |
| findCrossings | 14709 | 32 | — | 0230-area.js |
| niceNumber | 14743 | 14 | — | 0230-area.js |
| short | 14757 | 1 | — | 0230-area.js |
| numberPart | 14759 | 4 | — | 0230-area.js |
| splitRoots | 14764 | 8 | — | 0230-area.js |
| computeArea | 14775 | 10 | — | 0230-area.js |
| areaKey | 14786 | 4 | — | 0230-area.js |
| showAreaMode | 14790 | 7 | — | 0230-area.js |
| setAreaMode | 14797 | 11 | — | 0230-area.js |
| revealArea | 14809 | 9 | — | 0230-area.js |
| computeAreaOnly | 14819 | 72 | — | 0230-area.js |
| numberPartVec | 14891 | 1 | — | 0230-area.js |
| seriesY | 14894 | 11 | — | 0230-area.js |
| drawArea | 14905 | 88 | — | 0230-area.js |
| fmtK | 14994 | 5 | — | 0230-area.js |
| revState | 15000 | 4 | — | 0230-area.js |
| revUndoable | 15004 | 12 | — | 0230-area.js |
| revRestore | 15016 | 7 | — | 0230-area.js |
| revOpen | 15024 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15043 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15044 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15046 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15050 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15060 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15063 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15076 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15110 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15117 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15125 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15145 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15155 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15159 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15214 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15216 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15354 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15381 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15461 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15603 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15635 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15648 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15664 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15665 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15667 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15679 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15692 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15699 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15703 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15714 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15920 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15937 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16103 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16121 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16124 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16148 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16168 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16175 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16200 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16213 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16279 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16393 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16428 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16441 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16470 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16492 | 1 | — | 0260-volume.js |
| shapeTo3d | 16494 | 7 | — | 0260-volume.js |
| buildVolume3d | 16501 | 141 | — | 0260-volume.js |
| volumeAuto | 16644 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16656 | 6 | — | 0260-volume.js |
| drawSphere | 16664 | 25 | — | 0260-volume.js |
| clearVolume | 16690 | 8 | — | 0260-volume.js |
| setVolumeShade | 16700 | 14 | — | 0260-volume.js |
| solidNow | 16722 | 7 | — | 0260-volume.js |
| showSolidValues | 16729 | 17 | — | 0260-volume.js |
| solidRefresh | 16747 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16752 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16759 | 30 | — | 0260-volume.js |
| volumeSetup | 16790 | 10 | — | 0260-volume.js |
| realRegion | 16810 | 9 | — | 0260-volume.js |
| findRealRegion | 16819 | 58 | — | 0260-volume.js |
| signChanges | 16878 | 9 | — | 0260-volume.js |
| polar | 16887 | 1 | — | 0260-volume.js |
| regionExpr | 16890 | 6 | — | 0260-volume.js |
| regionNumeric | 16898 | 10 | — | 0260-volume.js |
| regionDigits | 16909 | 1 | — | 0260-volume.js |
| regionExact | 16915 | 1 | — | 0260-volume.js |
| regionIntegral | 16918 | 9 | — | 0260-volume.js |
| aboutValue | 16928 | 1 | — | 0260-volume.js |
| computeVolume | 16931 | 32 | — | 0260-volume.js |
| encOffer | 16966 | 9 | — | 0260-volume.js |
| computeSurface | 16977 | 64 | — | 0260-volume.js |
| encD | 17064 | 1 | — | 0260-volume.js |
| encGrid | 17066 | 5 | — | 0260-volume.js |
| encParts | 17072 | 22 | — | 0260-volume.js |
| encEdge | 17096 | 14 | — | 0260-volume.js |
| nearSimples | 17111 | 12 | — | 0260-volume.js |
| nearSimple | 17123 | 1 | — | 0260-volume.js |
| shiftSq | 17125 | 1 | — | 0260-volume.js |
| encValues | 17127 | 1 | — | 0260-volume.js |
| encRound | 17129 | 39 | — | 0260-volume.js |
| encRect | 17170 | 33 | — | 0260-volume.js |
| encSum | 17205 | 28 | — | 0260-volume.js |
| encNumeric | 17235 | 6 | — | 0260-volume.js |
| encText | 17242 | 12 | — | 0260-volume.js |
| encExpr | 17256 | 13 | — | 0260-volume.js |
| encIntegral | 17271 | 20 | — | 0260-volume.js |
| encRegion | 17294 | 34 | — | 0260-volume.js |
| computeEnclosed | 17329 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17419 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17420 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17434 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17451 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17453 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17552 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17624 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17641 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17641 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17643 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17650 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17665 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17673 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17679 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17713 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17723 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17734 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17818 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17824 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17842 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17915 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17917 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17926 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17951 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17982 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18048 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18068 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18081 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18092 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18093 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18099 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18149 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18150 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18156 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18180 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18189 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18220 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18227 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18230 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18237 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18255 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18259 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18282 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18289 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18294 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18295 | 176 | — | 0290-3d-plot-1.js |
| zRange3d | 18472 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18485 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18535 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18543 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18559 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18593 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18611 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18612 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18619 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18625 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18637 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18642 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18657 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18676 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18697 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18747 | 10 | — | 0290-3d-plot-1.js |
| labText | 18758 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18761 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18762 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18773 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18788 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18793 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18812 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18827 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18856 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18858 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18860 | 1 | — | 0290-3d-plot-1.js |
| digits | 18862 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18872 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18876 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18883 | 29 | — | 0290-3d-plot-1.js |
| digText | 18913 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18922 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18924 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18926 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18930 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18942 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19022 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19031 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19047 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19054 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19221 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19248 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19277 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19298 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19310 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19323 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19336 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19396 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19399 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19428 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19506 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19537 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19579 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19625 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19632 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19638 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19647 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19652 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19658 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19659 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19660 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19664 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19665 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19666 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19674 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19726 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19750 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19807 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19837 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19868 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19892 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19899 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19954 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19961 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20172 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20191 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20234 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20237 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20238 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20240 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20244 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20250 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20365 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20413 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20433 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20568 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20581 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20638 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20759 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20924 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20967 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21167 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21188 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21190 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21201 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21220 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21251 | 1 | — | 0310-3d-plot-3.js |
| pp | 21253 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21256 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21263 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21273 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21280 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21318 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21358 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21366 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21373 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21403 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21405 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21412 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21429 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21443 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21518 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21633 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21703 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21732 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21785 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21810 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21869 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21881 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22133 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22137 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22920 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22933 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22954 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22985 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23205 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23206 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23208 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23217 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23218 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23220 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23223 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23224 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23230 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23241 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23242 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23255 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23288 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23300 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23320 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23343 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23367 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23388 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23403 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23423 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23448 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23458 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23481 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23510 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24032 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24038 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24040 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24059 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24117 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24121 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24127 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24135 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24147 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24347 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24350 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24353 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24354 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24355 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24381 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24388 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24400 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24409 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24429 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24452 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24458 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24462 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24481 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24519 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24563 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24597 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24599 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24600 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24606 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24608 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24620 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24633 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24645 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24656 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24675 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24688 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24710 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24717 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24729 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24734 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24779 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24807 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24822 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24859 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24927 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25136 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25161 | 14 | — | 0380-user-definitions.js |
| noteNames | 25176 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25192 | 26 | — | 0380-user-definitions.js |
| renameDef | 25222 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25231 | 1 | — | 0380-user-definitions.js |
| openDefs | 25232 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25379 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25387 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25406 | 9 | — | 0390-exchange-rates.js |
| openRates | 25415 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25449 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25459 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25460 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25469 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25480 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25490 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25534 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25554 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25565 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25578 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25591 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25592 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25627 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25628 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25642 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25666 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25670 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25689 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25697 | 12 | — | 0400-history-search-selection.js |
| selMore | 25709 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25779 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25784 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25795 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25800 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25816 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25825 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25850 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25875 | 12 | — | 0410-memory-keys.js |
| showMemory | 25887 | 6 | — | 0410-memory-keys.js |
| memOp | 25899 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25916 | 3 | — | 0410-memory-keys.js |
| memAdd | 25919 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25969 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25986 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25996 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26002 | 5 | — | 0420-what-is-new.js |
| closeNews | 26009 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26010 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26055 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26078 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26079 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26082 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26093 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26095 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26124 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26134 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26139 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26148 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26198 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26200 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26216 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26225 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26234 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26252 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26274 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26292 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26301 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26318 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26321 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26327 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26336 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26346 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26357 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26380 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26401 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26402 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26416 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26422 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26428 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26443 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26547 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26554 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26582 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26588 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26597 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26604 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26613 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26618 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26623 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26624 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26625 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26634 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26639 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26650 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26657 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26681 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26684 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26701 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26732 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26739 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26742 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26745 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26749 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26760 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26779 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26994 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27012 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27014 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27022 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27025 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27034 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27041 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27048 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27076 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27077 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27081 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27093 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27107 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27169 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27202 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27291 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27304 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27337 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27400 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27402 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27438 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27445 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27447 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27448 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27450 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27450 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27451 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27453 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27455 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27456 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27459 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27463 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27463 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27465 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27466 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27467 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27469 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27471 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27484 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27490 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27493 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27494 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27498 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27559 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27569 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27579 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27682 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27757 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27807 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27880 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27920 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27925 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27931 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27989 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27996 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27998 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28018 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28019 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28020 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28022 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28025 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28026 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28072 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28087 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28091 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28097 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28103 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28149 | 1 | — | 0450-conversion.js |
| fuelFrom | 28150 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28153 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28172 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28174 | 5 | — | 0460-statistics-1.js |
| statNum | 28180 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28195 | 5 | — | 0460-statistics-1.js |
| statVal | 28204 | 4 | — | 0460-statistics-1.js |
| statPlain | 28215 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28236 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28248 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28259 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28272 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28279 | 4 | — | 0460-statistics-1.js |
| statMedian | 28289 | 1 | — | 0460-statistics-1.js |
| statSum | 28293 | 5 | — | 0460-statistics-1.js |
| statOne | 28299 | 17 | — | 0460-statistics-1.js |
| allSame | 28319 | 1 | — | 0460-statistics-1.js |
| statLine | 28322 | 17 | — | 0460-statistics-1.js |
| statR2 | 28341 | 10 | — | 0460-statistics-1.js |
| statModels | 28352 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28471 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28481 | 14 | — | 0460-statistics-1.js |
| slipKey | 28523 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28525 | 155 | — | 0460-statistics-1.js |
| importDecode | 28695 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28712 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28733 | 7 | — | 0460-statistics-1.js |
| importParse | 28741 | 33 | — | 0460-statistics-1.js |
| importFailText | 28774 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28785 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28800 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28875 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28899 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28905 | 2 | — | 0460-statistics-1.js |
| noteWord | 28908 | 1 | — | 0460-statistics-1.js |
| noteUses | 28910 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28919 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29570 | 9 | — | 0460-statistics-1.js |
| DISTS | 29580 | 7 | — | 0460-statistics-1.js |
| distCheck | 29589 | 7 | — | 0460-statistics-1.js |
| distPdf | 29597 | 14 | — | 0460-statistics-1.js |
| distMoments | 29629 | 7 | — | 0470-statistics-2.js |
| distRange | 29636 | 8 | — | 0470-statistics-2.js |
| distExpr | 29650 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29667 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29710 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29738 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29754 | 8 | — | 0470-statistics-2.js |
| tickNum | 29762 | 1 | — | 0470-statistics-2.js |
| binStep | 29766 | 10 | — | 0470-statistics-2.js |
| statPoly | 29777 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29798 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29800 | 1 | — | 0470-statistics-2.js |
| statsNow | 29806 | 1 | — | 0470-statistics-2.js |
| statsWith | 29810 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29821 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29844 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29858 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30592 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30955 | 1 | — | 0480-tools-1.js |
| toolMatches | 30956 | 6 | — | 0480-tools-1.js |
| toolTexts | 30967 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30980 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30989 | 4 | — | 0480-tools-1.js |
| toolMoment | 30998 | 1 | — | 0480-tools-1.js |
| toolCopy | 30999 | 1 | — | 0480-tools-1.js |
| toolKeep | 31000 | 1 | — | 0480-tools-1.js |
| toolMemo | 31002 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31003 | 1 | — | 0480-tools-1.js |
| itApi | 31004 | 8 | — | 0480-tools-1.js |
| loadCAD | 31013 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31019 | 4 | — | 0480-tools-1.js |
| cadApi | 31023 | 12 | — | 0480-tools-1.js |
| openCAD | 31035 | 4 | — | 0480-tools-1.js |
| pickCad | 31041 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31066 | 8 | — | 0480-tools-1.js |
| cadArrived | 31074 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31101 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31104 | 4 | — | 0480-tools-1.js |
| arApi | 31110 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31117 | 3 | — | 0480-tools-1.js |
| loadTech | 31123 | 4 | — | 0480-tools-1.js |
| jsonOf | 31127 | 1 | — | 0480-tools-1.js |
| techApi | 31128 | 23 | — | 0480-tools-1.js |
| openTech | 31151 | 3 | — | 0480-tools-1.js |
| addToolLine | 31156 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31169 | 1 | — | 0480-tools-1.js |
| itKindOf | 31174 | 15 | — | 0480-tools-1.js |
| itWork | 31189 | 4 | — | 0480-tools-1.js |
| itPreview | 31194 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31203 | 8 | — | 0480-tools-1.js |
| updateItBand | 31214 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31230 | 3 | — | 0480-tools-1.js |
| useTool | 31233 | 11 | — | 0480-tools-1.js |
| toolRow | 31244 | 5 | — | 0480-tools-1.js |
| openTools | 31249 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31292 | 2 | — | 0480-tools-1.js |
| PV | 31295 | 23 | — | 0480-tools-1.js |
| PHYS | 31320 | 144 | — | 0480-tools-1.js |
| sigDigits | 31465 | 8 | — | 0480-tools-1.js |
| sigRound | 31475 | 13 | — | 0480-tools-1.js |
| unitShow | 31489 | 1 | — | 0480-tools-1.js |
| supNum | 31490 | 1 | — | 0480-tools-1.js |
| unitDim | 31493 | 8 | — | 0480-tools-1.js |
| physValue | 31503 | 11 | — | 0480-tools-1.js |
| physParse | 31515 | 6 | — | 0480-tools-1.js |
| physSolve | 31522 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31562 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31759 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31760 | 1 | — | 0480-tools-1.js |
| prRng | 31763 | 5 | — | 0480-tools-1.js |
| prGcd | 31768 | 1 | — | 0480-tools-1.js |
| prQ | 31769 | 1 | — | 0480-tools-1.js |
| prQtext | 31770 | 1 | — | 0480-tools-1.js |
| prPoly | 31773 | 9 | — | 0480-tools-1.js |
| prMake | 31783 | 75 | — | 0480-tools-1.js |
| prSteps | 31859 | 1 | — | 0480-tools-1.js |
| prAsk | 31860 | 6 | — | 0480-tools-1.js |
| prAnswer | 31867 | 8 | — | 0480-tools-1.js |
| prParts | 31876 | 7 | — | 0480-tools-1.js |
| prJudge | 31884 | 23 | — | 0480-tools-1.js |
| prHint | 31908 | 11 | — | 0480-tools-1.js |
| prRedo | 31919 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31920 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31921 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31925 | 2 | — | 0480-tools-1.js |
| prIsIT | 31927 | 1 | — | 0480-tools-1.js |
| prSub | 31928 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31929 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31930 | 76 | — | 0480-tools-1.js |
| prAskIT | 32006 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32032 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32044 | 18 | — | 0480-tools-1.js |
| prHintIT | 32063 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32091 | 32 | — | 0480-tools-1.js |
| itGoName | 32239 | 6 | — | 0490-tools-2.js |
| itGo | 32245 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32250 | 23 | — | 0490-tools-2.js |
| openITIndex | 32273 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32287 | 13 | — | 0490-tools-2.js |
| prPrint | 32300 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32310 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32420 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32504 | 1 | — | 0490-tools-2.js |
| cardOf | 32513 | 1 | — | 0490-tools-2.js |
| levelName | 32514 | 1 | — | 0490-tools-2.js |
| openLearn | 32515 | 30 | — | 0490-tools-2.js |
| cardGraph | 32546 | 34 | — | 0490-tools-2.js |
| cardExample | 32583 | 18 | — | 0490-tools-2.js |
| cardSection | 32601 | 1 | — | 0490-tools-2.js |
| symLearned | 32618 | 1 | — | 0490-tools-2.js |
| symDictInto | 32619 | 26 | — | 0490-tools-2.js |
| symExample | 32647 | 5 | — | 0490-tools-2.js |
| symSlider | 32653 | 25 | — | 0490-tools-2.js |
| openSymCard | 32679 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32706 | 33 | — | 0490-tools-2.js |
| openCard | 32740 | 34 | — | 0490-tools-2.js |
| autoArgs | 32775 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32785 | 27 | — | 0490-tools-2.js |
| keyWhere | 32816 | 8 | — | 0490-tools-2.js |
| howShown | 32824 | 1 | — | 0490-tools-2.js |
| howGo | 32825 | 1 | — | 0490-tools-2.js |
| howRow | 32826 | 9 | — | 0490-tools-2.js |
| cardForLine | 32836 | 24 | — | 0490-tools-2.js |
| cardKeys | 32861 | 1 | — | 0490-tools-2.js |
| cardHow | 32866 | 7 | — | 0490-tools-2.js |
| lsE | 32874 | 1 | — | 0490-tools-2.js |
| lsS | 32875 | 1 | — | 0490-tools-2.js |
| lessonFill | 32886 | 10 | — | 0490-tools-2.js |
| prHow | 32897 | 1 | — | 0490-tools-2.js |
| unitSheet | 32900 | 10 | — | 0490-tools-2.js |
| newestLine | 32913 | 1 | — | 0490-tools-2.js |
| openToolId | 32914 | 1 | — | 0490-tools-2.js |
| open3dTry | 32915 | 7 | — | 0490-tools-2.js |
| needLine | 32922 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32923 | 36 | — | 0490-tools-2.js |
| openAppCard | 32959 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32978 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32983 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32991 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33003 | 8 | — | 0500-lists.js |
| openLists | 33011 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33021 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33080 | 2 | — | 0510-result-actions.js |
| copyActs | 33082 | 1 | — | 0510-result-actions.js |
| valueSheet | 33083 | 6 | — | 0510-result-actions.js |
| resultSheet | 33091 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33105 | 7 | — | 0510-result-actions.js |
| keepResult | 33117 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33284 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33486 | 33 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33521 | 10 | — | 0520-settings.js |
| fitBar | 33535 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33546 | 10 | — | 0520-settings.js |
| precisionSheet | 33557 | 14 | — | 0520-settings.js |
| cycle | 33571 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33597 | 5 | — | 0530-about.js |
| shareApp | 33603 | 6 | — | 0530-about.js |
| sendFeedback | 33611 | 9 | — | 0530-about.js |
| openAbout | 33620 | 51 | — | 0530-about.js |
| loadLicenses | 33672 | 10 | — | 0530-about.js |
| openLicenses | 33682 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33712 | 1 | — | 0540-pro.js |
| proPrompt | 33718 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33755 | 5 | — | 0540-pro.js |
| openTerms | 33763 | 1 | — | 0540-pro.js |
| cautionLine | 33769 | 4 | — | 0540-pro.js |
| joinSentences | 33774 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33779 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33791 | 1 | — | 0540-pro.js |
| PRO_LINE | 33793 | 24 | — | 0540-pro.js |
| PRO_INFO | 33818 | 32 | — | 0540-pro.js |
| proFeatures | 33854 | 7 | — | 0540-pro.js |
| proIco | 33884 | 6 | — | 0540-pro.js |
| freeFeatures | 33891 | 6 | — | 0540-pro.js |
| openPro | 33897 | 7 | — | 0540-pro.js |
| proStrip | 33908 | 18 | — | 0540-pro.js |
| fillPro | 33926 | 78 | — | 0540-pro.js |
| buyPro | 34004 | 4 | — | 0540-pro.js |
| restorePro | 34008 | 5 | — | 0540-pro.js |
| proChanged | 34014 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34030 | 30 | — | 0550-export.js |
| plainNumber | 34065 | 10 | — | 0550-export.js |
| clearHistImport | 34083 | 4 | histImport | 0550-export.js |
| importHistory | 34087 | 6 | histImport | 0550-export.js |
| csvContext | 34108 | 6 | — | 0550-export.js |
| readContext | 34114 | 13 | — | 0550-export.js |
| mapSnapshot | 34127 | 1 | — | 0550-export.js |
| fitFormOk | 34132 | 1 | — | 0550-export.js |
| histArith | 34138 | 28 | — | 0550-export.js |
| histValueOk | 34166 | 1 | — | 0550-export.js |
| histDec | 34174 | 1 | — | 0550-export.js |
| histKindCell | 34182 | 1 | — | 0550-export.js |
| histValueCell | 34189 | 1 | — | 0550-export.js |
| histSolFits | 34192 | 9 | — | 0550-export.js |
| histValueFits | 34204 | 21 | — | 0550-export.js |
| histToolFromFile | 34229 | 15 | — | 0550-export.js |
| histKeyExpr | 34245 | 1 | — | 0550-export.js |
| histFromComma | 34247 | 7 | — | 0550-export.js |
| histFromFile | 34258 | 6 | — | 0550-export.js |
| histExprFromFile | 34267 | 4 | — | 0550-export.js |
| histMinute | 34273 | 1 | — | 0550-export.js |
| histFileSame | 34286 | 24 | — | 0550-export.js |
| histAnswerKey | 34313 | 6 | — | 0550-export.js |
| histSameLine | 34319 | 13 | — | 0550-export.js |
| histMergeOk | 34335 | 1 | — | 0550-export.js |
| renumberRead | 34340 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34355 | 6 | — | 0550-export.js |
| parseHistoryFile | 34362 | 91 | — | 0550-export.js |
| histLoss | 34466 | 1 | — | 0550-export.js |
| histCsvKey | 34467 | 1 | — | 0550-export.js |
| readHistoryFile | 34476 | 85 | histPinned | 0550-export.js |
| historyFileText | 34565 | 1 | — | 0550-export.js |
| exportHistory | 34568 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34599 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34604 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34612 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34622 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34628 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34637 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34655 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34685 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34708 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34715 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34750 | 7 | — | 0570-back-pause.js |
| resetKeys | 34761 | 20 | — | 0570-back-pause.js |
| resetSheet | 34781 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34806 | 12 | — | 0570-back-pause.js |
| undoReady | 34820 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34824 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34826 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34829 | 7 | — | 0570-back-pause.js |
| resetAll | 34836 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34866 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34872 | 10 | — | 0570-back-pause.js |
| resetUndo | 34882 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34942 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34951 | 9 | — | 0570-back-pause.js |
| plainObj | 34960 | 1 | — | 0570-back-pause.js |
| nameOk | 34962 | 1 | — | 0570-back-pause.js |
| textOk | 34963 | 1 | — | 0570-back-pause.js |
| defVarOk | 34964 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34965 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34968 | 2 | — | 0570-back-pause.js |
| backupValue | 34971 | 51 | — | 0570-back-pause.js |
| backupCheck | 35025 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35074 | 4 | — | 0570-back-pause.js |
| utf8Size | 35099 | 10 | — | 0570-back-pause.js |
| megabytes | 35109 | 1 | — | 0570-back-pause.js |
| groupedInt | 35110 | 1 | — | 0570-back-pause.js |
| backupOver | 35112 | 35 | — | 0570-back-pause.js |
| backupData | 35148 | 23 | — | 0570-back-pause.js |
| backupExport | 35171 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35208 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35222 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35240 | 13 | — | 0570-back-pause.js |
| backupArrived | 35254 | 7 | — | 0570-back-pause.js |
| backupSheet | 35262 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35292 | 12 | — | 0570-back-pause.js |
| backupApply | 35304 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35352 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35353 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35386 | 3 | — | 0580-boot.js |
| activeSkin | 35389 | 1 | — | 0580-boot.js |
| skinFace | 35391 | 6 | — | 0580-boot.js |
| openSettingAt | 35398 | 8 | — | 0580-boot.js |
| openThemes | 35407 | 5 | — | 0580-boot.js |
| closeSkinTip | 35417 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35418 | 21 | skinTip | 0580-boot.js |
| tellBars | 35442 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35452 | 7 | — | 0580-boot.js |
| addKeyHint | 35460 | 4 | — | 0580-boot.js |
| syncKeyHints | 35464 | 6 | — | 0580-boot.js |
| fitKeyHints | 35472 | 13 | — | 0580-boot.js |
| applyTheme | 35486 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35517 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35541 | 20 | — | 0580-boot.js |
| chooseLanguage | 35564 | 5 | — | 0580-boot.js |
| langAutoLabel | 35570 | 5 | — | 0580-boot.js |
| langAutoNote | 35575 | 1 | — | 0580-boot.js |
| setLanguage | 35576 | 25 | — | 0580-boot.js |
| boot | 35625 | 28 | — | 0580-boot.js |
| startupMark | 35658 | 8 | — | 0580-boot.js |
| startEngine | 35666 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
