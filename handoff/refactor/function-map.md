# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,296、ページの関数の一番上の関数 1,548、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21972 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29568 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28677 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23345 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21716 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4909 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26537 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24762 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15572 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32956 | 202 | settings | 0520-settings.js |
| liquidPaint | 20802 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23982 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8473 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31236 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19796 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12815 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18135 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15795 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18892 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20594 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30268 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28283 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25067 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30994 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16358 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10679 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15319 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15075 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13451 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20268 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10827 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1384 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2374 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26767 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1282 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10206 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1391 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1880 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2115 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25239 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7630 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2339 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25367 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28556 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1388 | 45 | 2 | keepLine, releaseKept |
| histSel | 1364 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1393 | 7 | 2 | liveCell, liveCellOff |
| page | 1675 | 7 | 2 | setPage, settingsChanged |
| sugData | 11704 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34924 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1364 | 4 | 2 | closeNews, showNews |
| fromBand | 1394 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4886 | 3 | 2 | commit, commitWork |
| stopping | 4886 | 3 | 2 | commit, commitWork |
| skinTip | 34989 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1364 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1393 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1464 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1364 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1392 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4886 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11166 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11704 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11704 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33741 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 672 | 45 | 1 | applyNumFmt |
| commaMode | 672 | 36 | 1 | applyNumFmt |
| engineReady | 2941 | 11 | 1 | startEngine |
| ansNos | 1299 | 8 | 1 | setAnsNos |
| PRO | 875 | 6 | 1 | proChanged |
| keysFolded | 1924 | 6 | 1 | foldKeys |
| dualKeys | 1880 | 5 | 1 | applyDualKeys |
| histTouching | 1407 | 4 | 1 | histTouchEnd |
| rpnKeys | 1833 | 4 | 1 | buildKeypad |
| digitsSeen | 25987 | 4 | 1 | digitsMark |
| histReveal | 1397 | 3 | 1 | revealHistLine |
| pinch | 1524 | 3 | 1 | bindPinch |
| olderJob | 7630 | 3 | 1 | renderHistory |
| engineName | 33257 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1366 | 2 | 1 | memOp |
| liveRes | 1392 | 2 | 1 | showPreview |
| progEl | 2052 | 2 | 1 | progBand |
| previewTimer | 2941 | 2 | 1 | exprChanged |
| busyTimer | 4886 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 274 | 1 | — | 0020-helpers.js |
| trf | 277 | 1 | — | 0020-helpers.js |
| debounce | 282 | 1 | — | 0020-helpers.js |
| vibrate | 283 | 1 | — | 0020-helpers.js |
| own | 287 | 1 | — | 0020-helpers.js |
| toast | 292 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 305 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 310 | 4 | — | 0020-helpers.js |
| copyText | 316 | 4 | — | 0020-helpers.js |
| openUrl | 320 | 4 | — | 0020-helpers.js |
| manualLang | 334 | 1 | — | 0020-helpers.js |
| manualUrl | 335 | 1 | — | 0020-helpers.js |
| manualPdf | 336 | 1 | — | 0020-helpers.js |
| loadManual | 337 | 11 | — | 0020-helpers.js |
| openManualWeb | 349 | 4 | — | 0020-helpers.js |
| openManual | 354 | 13 | — | 0020-helpers.js |
| renderManual | 367 | 32 | — | 0020-helpers.js |
| manualGo | 399 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 464 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 547 | 1 | — | 0040-settings.js |
| clampText | 548 | 1 | — | 0040-settings.js |
| textFactor | 549 | 1 | — | 0040-settings.js |
| textScale | 550 | 1 | — | 0040-settings.js |
| histScale | 551 | 1 | — | 0040-settings.js |
| wrapMode | 559 | 1 | — | 0040-settings.js |
| wrapChars | 560 | 1 | — | 0040-settings.js |
| applyWrap | 561 | 5 | — | 0040-settings.js |
| applyTextSize | 570 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 586 | 5 | refitT | 0040-settings.js |
| setTextFactor | 593 | 8 | — | 0040-settings.js |
| saveSettings | 634 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 654 | 4 | — | 0050-number-format.js |
| localeFormat | 661 | 11 | — | 0050-number-format.js |
| groupLike | 679 | 14 | — | 0050-number-format.js |
| applyNumFmt | 694 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 713 | 13 | — | 0050-number-format.js |
| isDigit | 726 | 1 | — | 0050-number-format.js |
| ungroupDots | 732 | 4 | — | 0050-number-format.js |
| toInternal | 736 | 10 | — | 0050-number-format.js |
| toDisplay | 747 | 8 | — | 0050-number-format.js |
| mathSource | 758 | 13 | — | 0050-number-format.js |
| commaMath | 772 | 17 | — | 0050-number-format.js |
| decSign | 790 | 1 | — | 0050-number-format.js |
| digitSpaces | 802 | 20 | — | 0050-number-format.js |
| groupedRun | 825 | 11 | — | 0050-number-format.js |
| formatProblem | 837 | 26 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 876 | 8 | — | 0060-pro.js |
| proOffered | 884 | 1 | — | 0060-pro.js |
| hasPro | 885 | 1 | — | 0060-pro.js |
| proGate | 956 | 6 | — | 0060-pro.js |
| maxPrecision | 962 | 1 | — | 0060-pro.js |
| try3dLeft | 972 | 4 | — | 0060-pro.js |
| can3d | 976 | 1 | — | 0060-pro.js |
| may3d | 978 | 1 | — | 0060-pro.js |
| open3dOk | 980 | 6 | — | 0060-pro.js |
| startTry3d | 986 | 6 | — | 0060-pro.js |
| endTry3d | 993 | 7 | — | 0060-pro.js |
| showTry3d | 1000 | 1 | — | 0060-pro.js |
| trycadLeft | 1005 | 1 | — | 0060-pro.js |
| trycadMark | 1009 | 1 | — | 0060-pro.js |
| trycadWasOn | 1010 | 1 | — | 0060-pro.js |
| cadOk | 1011 | 12 | — | 0060-pro.js |
| endTrycad | 1023 | 6 | — | 0060-pro.js |
| left3d | 1031 | 6 | — | 0060-pro.js |
| reviewApi | 1061 | 4 | — | 0060-pro.js |
| reviewRec | 1065 | 1 | — | 0060-pro.js |
| installTime | 1073 | 6 | — | 0060-pro.js |
| reviewWhy | 1080 | 17 | — | 0060-pro.js |
| reviewMoment | 1098 | 6 | — | 0060-pro.js |
| askReview | 1104 | 6 | — | 0060-pro.js |
| reviewNote | 1110 | 1 | — | 0060-pro.js |
| noteUse | 1116 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1121 | 8 | — | 0060-pro.js |
| reviewDone | 1130 | 7 | — | 0060-pro.js |
| decimalsOnly | 1144 | 1 | — | 0060-pro.js |
| optsFor | 1145 | 4 | — | 0060-pro.js |
| addNotes | 1152 | 4 | — | 0060-pro.js |
| exactBeside | 1159 | 4 | — | 0060-pro.js |
| plainerForms | 1163 | 16 | — | 0060-pro.js |
| engineOpts | 1179 | 7 | — | 0060-pro.js |
| timeLimit | 1189 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1207 | 14 | — | 0070-history.js |
| histLineCheck | 1247 | 16 | — | 0070-history.js |
| validAnsNo | 1263 | 1 | — | 0070-history.js |
| histNoOf | 1281 | 1 | — | 0070-history.js |
| numberLines | 1284 | 6 | histNo | 0070-history.js |
| ansSkip | 1298 | 1 | — | 0070-history.js |
| setAnsNos | 1307 | 4 | ansNos | 0070-history.js |
| ansOf | 1313 | 13 | — | 0070-history.js |
| ansFollowHistory | 1328 | 12 | — | 0070-history.js |
| ansNowIndex | 1341 | 6 | — | 0070-history.js |
| saveHistoryNow | 1354 | 1 | — | 0070-history.js |
| trimHistory | 1357 | 6 | — | 0070-history.js |
| clip | 1369 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1418 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1424 | 1 | — | 0080-elements-1.js |
| histUser | 1425 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1426 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1452 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1467 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1478 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1500 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1506 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1525 | 1 | — | 0080-elements-1.js |
| pinchApply | 1528 | 9 | — | 0080-elements-1.js |
| freezeLong | 1541 | 9 | — | 0080-elements-1.js |
| thawLong | 1550 | 1 | — | 0080-elements-1.js |
| bindPinch | 1551 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1661 | 1 | — | 0080-elements-1.js |
| makeKey | 1700 | 44 | — | 0080-elements-1.js |
| bindPress | 1747 | 26 | — | 0080-elements-1.js |
| openVarPop | 1776 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1790 | 1 | — | 0080-elements-1.js |
| symPage | 1794 | 22 | — | 0080-elements-1.js |
| symFields | 1817 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1834 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1882 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1905 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1906 | 12 | — | 0080-elements-1.js |
| foldKeys | 1925 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1941 | 35 | — | 0080-elements-1.js |
| setPage | 1976 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1989 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2002 | 9 | — | 0080-elements-1.js |
| progOn | 2022 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2023 | 4 | — | 0080-elements-1.js |
| progType | 2028 | 7 | — | 0080-elements-1.js |
| progInt | 2036 | 5 | — | 0080-elements-1.js |
| progParts | 2041 | 11 | — | 0080-elements-1.js |
| progBand | 2053 | 10 | progEl | 0080-elements-1.js |
| progSave | 2063 | 1 | — | 0080-elements-1.js |
| rpnClean | 2079 | 9 | — | 0080-elements-1.js |
| rpnItem | 2089 | 8 | — | 0080-elements-1.js |
| rpnLine | 2098 | 1 | — | 0080-elements-1.js |
| rpnFill | 2100 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2107 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2114 | 1 | — | 0080-elements-1.js |
| rpnSave | 2116 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2117 | 1 | — | 0080-elements-1.js |
| rpnKey | 2121 | 7 | — | 0080-elements-1.js |
| rpnArg | 2131 | 14 | — | 0080-elements-1.js |
| rpnWork | 2148 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2158 | 1 | — | 0080-elements-1.js |
| rpnTake | 2159 | 15 | — | 0080-elements-1.js |
| rpnOp | 2174 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2199 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2210 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2221 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2227 | 7 | — | 0080-elements-1.js |
| rpnShown | 2238 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2251 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2282 | 6 | — | 0080-elements-1.js |
| progRefresh | 2289 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2294 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2340 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2345 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2363 | 8 | — | 0080-elements-1.js |
| tgt | 2375 | 1 | — | 0080-elements-1.js |
| targetChanged | 2376 | 1 | — | 0080-elements-1.js |
| boxSelected | 2378 | 1 | — | 0080-elements-1.js |
| insert | 2379 | 32 | — | 0080-elements-1.js |
| naturalKey | 2416 | 17 | — | 0080-elements-1.js |
| naturalMove | 2435 | 11 | — | 0080-elements-1.js |
| mlOn | 2453 | 1 | — | 0080-elements-1.js |
| mlLoad | 2454 | 10 | — | 0080-elements-1.js |
| mlSetup | 2465 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2494 | 1 | — | 0080-elements-1.js |
| mlFromField | 2497 | 12 | — | 0080-elements-1.js |
| mlChanged | 2510 | 12 | — | 0080-elements-1.js |
| mlTidy | 2525 | 5 | — | 0080-elements-1.js |
| mlWords | 2531 | 5 | — | 0080-elements-1.js |
| mlTeX | 2541 | 15 | — | 0080-elements-1.js |
| mlInsert | 2557 | 11 | — | 0080-elements-1.js |
| mlAction | 2569 | 9 | — | 0080-elements-1.js |
| action | 2578 | 88 | — | 0080-elements-1.js |
| toggleKeyboard | 2667 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2785 | 14 | — | 0080-elements-1.js |
| autosize | 2799 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2821 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2828 | 15 | — | 0080-elements-1.js |
| revealX | 2843 | 15 | — | 0080-elements-1.js |
| focusExpr | 2858 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2876 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2908 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2924 | 7 | — | 0090-elements-2.js |
| normalizeField | 2931 | 7 | — | 0090-elements-2.js |
| noteField | 2948 | 9 | — | 0090-elements-2.js |
| stepField | 2957 | 13 | — | 0090-elements-2.js |
| syncTyping | 2972 | 1 | — | 0090-elements-2.js |
| exprChanged | 2973 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2994 | 1 | — | 0090-elements-2.js |
| updateMathView | 2998 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3028 | 8 | — | 0090-elements-2.js |
| mathMarks | 3039 | 9 | — | 0090-elements-2.js |
| naturalSource | 3051 | 8 | — | 0090-elements-2.js |
| revealAt | 3059 | 10 | — | 0090-elements-2.js |
| revealIn | 3070 | 5 | — | 0090-elements-2.js |
| inputNotes | 3104 | 72 | — | 0090-elements-2.js |
| withNotes | 3177 | 10 | — | 0090-elements-2.js |
| previewFor | 3189 | 25 | — | 0090-elements-2.js |
| runPreview | 3214 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3251 | 16 | — | 0090-elements-2.js |
| shownText | 3268 | 6 | — | 0090-elements-2.js |
| displayResult | 3274 | 6 | — | 0090-elements-2.js |
| copyResultText | 3282 | 5 | — | 0090-elements-2.js |
| latexOf | 3290 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3324 | 20 | — | 0090-elements-2.js |
| ungroupText | 3346 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3352 | 4 | — | 0090-elements-2.js |
| resultText | 3356 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3367 | 40 | — | 0090-elements-2.js |
| supText | 3420 | 1 | — | 0090-elements-2.js |
| topApprox | 3422 | 13 | — | 0090-elements-2.js |
| resultLines | 3436 | 7 | — | 0090-elements-2.js |
| hasUnits | 3444 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3449 | 7 | — | 0090-elements-2.js |
| numberNodes | 3459 | 41 | — | 0090-elements-2.js |
| plainInto | 3501 | 13 | — | 0090-elements-2.js |
| groupText | 3520 | 14 | — | 0090-elements-2.js |
| mathWords | 3538 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3602 | 8 | — | 0090-elements-2.js |
| mjLoad | 3616 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3636 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3673 | 7 | — | 0090-elements-2.js |
| showResult | 3680 | 20 | — | 0090-elements-2.js |
| fitLines | 3702 | 27 | — | 0090-elements-2.js |
| mathResult | 3735 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3875 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3876 | 6 | — | 0090-elements-2.js |
| endsOpen | 3883 | 1 | — | 0090-elements-2.js |
| localMessage | 3884 | 13 | — | 0090-elements-2.js |
| sayable | 3905 | 1 | — | 0090-elements-2.js |
| POLE | 3906 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3907 | 1 | — | 0090-elements-2.js |
| typedCall | 3909 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3920 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3933 | 1 | — | 0100-giac-1.js |
| casKind | 3934 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3953 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3965 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3975 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3985 | 10 | — | 0100-giac-1.js |
| casHint | 3997 | 13 | — | 0100-giac-1.js |
| casLoad | 4013 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4017 | 9 | — | 0100-giac-1.js |
| casFailText | 4028 | 1 | — | 0100-giac-1.js |
| casPlain | 4035 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4036 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4041 | 6 | — | 0100-giac-1.js |
| casSame | 4048 | 5 | — | 0100-giac-1.js |
| casNum | 4069 | 6 | — | 0100-giac-1.js |
| casClose | 4077 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4082 | 1 | — | 0100-giac-1.js |
| listOf | 4083 | 1 | — | 0100-giac-1.js |
| casCheck | 4084 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4192 | 5 | — | 0100-giac-1.js |
| casDefinite | 4202 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4254 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4286 | 23 | — | 0100-giac-1.js |
| topSplit | 4310 | 9 | — | 0100-giac-1.js |
| casAngled | 4325 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4331 | 12 | — | 0100-giac-1.js |
| casTry | 4343 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4478 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4497 | 65 | — | 0100-giac-1.js |
| topArgs | 4563 | 10 | — | 0100-giac-1.js |
| engineForm | 4577 | 77 | — | 0100-giac-1.js |
| exactAgain | 4665 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4676 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4713 | 15 | — | 0100-giac-1.js |
| quantityName | 4728 | 1 | — | 0100-giac-1.js |
| dimText | 4730 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4742 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4747 | 25 | — | 0100-giac-1.js |
| showPreview | 4780 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4792 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4793 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4794 | 36 | — | 0100-giac-1.js |
| inchHint | 4833 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4844 | 1 | — | 0100-giac-1.js |
| symbolNote | 4847 | 20 | — | 0100-giac-1.js |
| inchNote | 4867 | 11 | — | 0100-giac-1.js |
| cutMessage | 4879 | 6 | — | 0100-giac-1.js |
| commit | 4897 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4909 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5174 | 1 | — | 0100-giac-1.js |
| keptStale | 5175 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5177 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5181 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5188 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5232 | 19 | — | 0100-giac-1.js |
| releaseKept | 5253 | 31 | kept | 0100-giac-1.js |
| keptCut | 5289 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5337 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5360 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5370 | 16 | — | 0100-giac-1.js |
| definitionMade | 5386 | 27 | — | 0100-giac-1.js |
| setInput | 5413 | 8 | — | 0100-giac-1.js |
| ansResolved | 5427 | 13 | — | 0110-giac-2.js |
| ansAgain | 5445 | 22 | ansLater | 0110-giac-2.js |
| announce | 5490 | 7 | — | 0110-giac-2.js |
| formBoxes | 5523 | 1 | — | 0110-giac-2.js |
| cfRow | 5525 | 1 | — | 0110-giac-2.js |
| cfCol | 5526 | 1 | — | 0110-giac-2.js |
| cfOp | 5527 | 1 | — | 0110-giac-2.js |
| cfBig | 5528 | 1 | — | 0110-giac-2.js |
| cfT | 5529 | 1 | — | 0110-giac-2.js |
| cfLbl | 5530 | 1 | — | 0110-giac-2.js |
| textWidth | 5630 | 1 | — | 0110-giac-2.js |
| cfTeX | 5632 | 1 | — | 0110-giac-2.js |
| renderTeX | 5633 | 4 | — | 0110-giac-2.js |
| scanBox | 5641 | 11 | — | 0110-giac-2.js |
| boxText | 5653 | 5 | — | 0110-giac-2.js |
| isName | 5658 | 1 | — | 0110-giac-2.js |
| asUnknown | 5661 | 5 | — | 0110-giac-2.js |
| formUnknown | 5669 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5671 | 9 | — | 0110-giac-2.js |
| formVar | 5681 | 5 | — | 0110-giac-2.js |
| formValue | 5686 | 10 | — | 0110-giac-2.js |
| eqNames | 5697 | 4 | — | 0110-giac-2.js |
| countEq | 5701 | 1 | — | 0110-giac-2.js |
| formProblems | 5703 | 36 | — | 0110-giac-2.js |
| formMissing | 5740 | 9 | — | 0110-giac-2.js |
| openForm | 5750 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5871 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5933 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5957 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6007 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6011 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6046 | 7 | — | 0110-giac-2.js |
| showCellPos | 6053 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6058 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6086 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6096 | 1 | — | 0110-giac-2.js |
| buildEquations | 6097 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6131 | 2 | — | 0110-giac-2.js |
| removeEquation | 6133 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6144 | 6 | — | 0110-giac-2.js |
| eqSide | 6151 | 5 | — | 0110-giac-2.js |
| solveExpr | 6156 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6170 | 4 | — | 0110-giac-2.js |
| closeForm | 6174 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6186 | 4 | — | 0110-giac-2.js |
| focusBox | 6193 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6202 | 11 | — | 0110-giac-2.js |
| formEnter | 6216 | 17 | — | 0110-giac-2.js |
| formChanged | 6233 | 63 | — | 0110-giac-2.js |
| revealResult | 6300 | 14 | — | 0110-giac-2.js |
| formInsert | 6315 | 17 | — | 0110-giac-2.js |
| formCalculate | 6332 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6357 | 8 | — | 0110-giac-2.js |
| formRestore | 6365 | 8 | — | 0110-giac-2.js |
| formRemember | 6374 | 19 | — | 0110-giac-2.js |
| keepDraft | 6396 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6401 | 5 | — | 0110-giac-2.js |
| formStep | 6407 | 14 | — | 0110-giac-2.js |
| formClear | 6421 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6432 | 23 | — | 0110-giac-2.js |
| matrixCells | 6456 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6466 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6479 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6496 | 7 | — | 0110-giac-2.js |
| pasteValue | 6505 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6513 | 10 | — | 0110-giac-2.js |
| pastedValues | 6524 | 11 | — | 0110-giac-2.js |
| pasteText | 6537 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6543 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6610 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6619 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6648 | 27 | — | 0110-giac-2.js |
| parseBlock | 6675 | 17 | — | 0110-giac-2.js |
| formPaste | 6692 | 42 | — | 0110-giac-2.js |
| splitTop | 6736 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6747 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6790 | 8 | — | 0110-giac-2.js |
| hasX | 6804 | 1 | — | 0110-giac-2.js |
| hasVar | 6805 | 1 | — | 0110-giac-2.js |
| r6 | 6806 | 1 | — | 0110-giac-2.js |
| eqVars | 6807 | 4 | — | 0110-giac-2.js |
| formGraphable | 6811 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6831 | 11 | — | 0110-giac-2.js |
| around | 6842 | 1 | — | 0110-giac-2.js |
| pairText | 6843 | 1 | — | 0110-giac-2.js |
| formGraph | 6844 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6928 | 11 | — | 0120-giac-3.js |
| plotSystem | 6940 | 15 | — | 0120-giac-3.js |
| matrixRows | 6966 | 15 | — | 0120-giac-3.js |
| graphRoute | 6981 | 32 | — | 0120-giac-3.js |
| graphOf | 7013 | 23 | — | 0120-giac-3.js |
| graphLabel | 7037 | 2 | — | 0120-giac-3.js |
| plottable | 7044 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7053 | 1 | — | 0120-giac-3.js |
| beforeClose | 7055 | 4 | — | 0120-giac-3.js |
| selectBox | 7061 | 17 | — | 0120-giac-3.js |
| firstPart | 7080 | 5 | — | 0120-giac-3.js |
| referenceParts | 7096 | 5 | — | 0120-giac-3.js |
| referenceText | 7101 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7102 | 1 | — | 0120-giac-3.js |
| lineRefs | 7103 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7104 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7126 | 18 | — | 0120-giac-3.js |
| insertText | 7147 | 7 | — | 0120-giac-3.js |
| wrapValue | 7154 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7168 | 7 | — | 0120-giac-3.js |
| roundHowText | 7176 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7182 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7207 | 4 | — | 0120-giac-3.js |
| halfUlp | 7212 | 5 | — | 0120-giac-3.js |
| applyUnc | 7219 | 10 | — | 0120-giac-3.js |
| settlePM | 7233 | 1 | — | 0120-giac-3.js |
| settleUnc | 7238 | 21 | — | 0120-giac-3.js |
| pmRight | 7277 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7278 | 1 | — | 0120-giac-3.js |
| lossKind | 7279 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7294 | 1 | — | 0120-giac-3.js |
| lossFound | 7297 | 17 | — | 0120-giac-3.js |
| settleLoss | 7316 | 31 | — | 0120-giac-3.js |
| lossPreview | 7349 | 6 | — | 0120-giac-3.js |
| decParts | 7357 | 6 | — | 0120-giac-3.js |
| sigDigits | 7364 | 1 | — | 0120-giac-3.js |
| roundSig | 7366 | 12 | — | 0120-giac-3.js |
| decAgree | 7379 | 7 | — | 0120-giac-3.js |
| curPrecision | 7387 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7391 | 1 | — | 0120-giac-3.js |
| ansBack | 7407 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7426 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7429 | 1 | — | 0120-giac-3.js |
| bigTried | 7430 | 1 | — | 0120-giac-3.js |
| hpGet | 7431 | 1 | — | 0120-giac-3.js |
| selUnc | 7435 | 5 | — | 0120-giac-3.js |
| lineUsable | 7441 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7443 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7447 | 5 | — | 0120-giac-3.js |
| refApprox | 7453 | 10 | — | 0120-giac-3.js |
| refineRefs | 7467 | 23 | — | 0120-giac-3.js |
| lineAgain | 7493 | 1 | — | 0120-giac-3.js |
| bigExact | 7494 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7536 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7548 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7554 | 4 | — | 0120-giac-3.js |
| insertResult | 7559 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7597 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7606 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7608 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7614 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7615 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7623 | 1 | — | 0120-giac-3.js |
| renderHistory | 7631 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7670 | 4 | — | 0120-giac-3.js |
| drawOlder | 7674 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7689 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7693 | 12 | — | 0120-giac-3.js |
| historyItem | 7706 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7769 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7795 | 16 | — | 0120-giac-3.js |
| oneItems | 7816 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7817 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7818 | 11 | — | 0120-giac-3.js |
| oneLines | 7829 | 14 | — | 0120-giac-3.js |
| edgeFade | 7845 | 6 | — | 0120-giac-3.js |
| fadeSel | 7855 | 1 | — | 0120-giac-3.js |
| fadesIn | 7856 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7869 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7878 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7904 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7955 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7956 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7964 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7998 | 89 | — | 0120-giac-3.js |
| functionOfX | 8090 | 8 | — | 0120-giac-3.js |
| outerParens | 8099 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8118 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8177 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8187 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8197 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8210 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8214 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8226 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8237 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8240 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8260 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8266 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8267 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8274 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8301 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8321 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8431 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8473 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8662 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8727 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8759 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8779 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9891 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9903 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9926 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9929 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9933 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9950 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9951 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9963 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9974 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10036 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10075 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10190 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10232 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10239 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10240 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10253 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10254 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10255 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10261 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10287 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10295 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10361 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10403 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10412 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10421 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10430 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10440 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10454 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10470 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10475 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10487 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10488 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10489 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10490 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10494 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10497 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10508 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10509 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10524 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10538 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10539 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10541 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10576 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10592 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10607 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10608 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10619 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10632 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10666 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10679 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10819 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10828 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10845 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10854 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10875 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10881 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10902 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10908 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10918 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10933 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10965 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10970 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11009 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11028 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11072 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11139 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11147 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11167 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11172 | 14 | — | 0160-examples.js |
| runStarter | 11186 | 6 | nextOpts | 0160-examples.js |
| useExample | 11334 | 5 | — | 0160-examples.js |
| openExamples | 11339 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11373 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11408 | 7 | — | 0170-catalogs.js |
| catName | 11452 | 1 | — | 0170-catalogs.js |
| openCatalog | 11571 | 73 | — | 0170-catalogs.js |
| catalogRow | 11644 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11677 | 11 | — | 0170-catalogs.js |
| useItem | 11688 | 5 | — | 0170-catalogs.js |
| unitText | 11730 | 5 | — | 0170-catalogs.js |
| loadSugData | 11735 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11742 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11770 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11781 | 15 | — | 0170-catalogs.js |
| unitsIn | 11798 | 14 | — | 0170-catalogs.js |
| unitNote | 11812 | 1 | — | 0170-catalogs.js |
| conversionChips | 11814 | 13 | — | 0170-catalogs.js |
| nameChips | 11829 | 40 | — | 0170-catalogs.js |
| unitCategory | 11870 | 4 | — | 0170-catalogs.js |
| showSuggest | 11874 | 11 | — | 0170-catalogs.js |
| applySuggest | 11886 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11907 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11947 | 62 | — | 0170-catalogs.js |
| argContext | 12014 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12032 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12067 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12095 | 1 | — | 0180-plot.js |
| topParts | 12097 | 12 | — | 0180-plot.js |
| topEquals | 12110 | 9 | — | 0180-plot.js |
| lineItems | 12122 | 28 | — | 0180-plot.js |
| equal2dKey | 12154 | 1 | — | 0180-plot.js |
| equal2dFor | 12155 | 9 | — | 0180-plot.js |
| plotItems | 12164 | 7 | — | 0180-plot.js |
| boxKind | 12172 | 1 | — | 0180-plot.js |
| tRange | 12174 | 1 | — | 0180-plot.js |
| sampleCurve | 12176 | 27 | — | 0180-plot.js |
| marchCells | 12205 | 48 | — | 0180-plot.js |
| gridAxis | 12253 | 1 | — | 0180-plot.js |
| computeImplicit | 12255 | 45 | — | 0180-plot.js |
| implicitWindow | 12301 | 8 | — | 0180-plot.js |
| shownExpr | 12312 | 1 | — | 0180-plot.js |
| setItems | 12313 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12350 | 1 | — | 0190-sliders.js |
| sliderLetters | 12352 | 13 | — | 0190-sliders.js |
| withSliders | 12366 | 4 | — | 0190-sliders.js |
| sliderOf | 12373 | 9 | — | 0190-sliders.js |
| sliderSet | 12382 | 5 | — | 0190-sliders.js |
| sliderNum | 12388 | 5 | — | 0190-sliders.js |
| sliderValues | 12393 | 5 | — | 0190-sliders.js |
| sliderShown | 12398 | 1 | — | 0190-sliders.js |
| sliderBox | 12401 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12527 | 22 | — | 0190-sliders.js |
| sliderGif | 12551 | 39 | — | 0190-sliders.js |
| frameWithBand | 12591 | 12 | — | 0190-sliders.js |
| closedCurve | 12605 | 6 | — | 0190-sliders.js |
| selfCrossings | 12617 | 35 | — | 0190-sliders.js |
| crossesItself | 12652 | 38 | — | 0190-sliders.js |
| overlapShare | 12693 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12729 | 1 | — | 0190-sliders.js |
| curveValue | 12730 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12744 | 23 | — | 0190-sliders.js |
| computeCurves | 12767 | 9 | — | 0190-sliders.js |
| curvesBox | 12777 | 8 | — | 0190-sliders.js |
| drawCurves | 12785 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12805 | 10 | — | 0190-sliders.js |
| openPlot | 12815 | 174 | — | 0190-sliders.js |
| openPlotWith | 12997 | 30 | — | 0190-sliders.js |
| askEngine | 13033 | 4 | — | 0190-sliders.js |
| numValue | 13041 | 4 | — | 0190-sliders.js |
| exactText | 13046 | 4 | — | 0190-sliders.js |
| applyPending | 13051 | 35 | — | 0190-sliders.js |
| compute | 13086 | 84 | — | 0190-sliders.js |
| autoView | 13170 | 50 | — | 0190-sliders.js |
| ctlRoom | 13221 | 4 | — | 0190-sliders.js |
| withoutRoom | 13226 | 5 | — | 0190-sliders.js |
| gifRoom | 13232 | 5 | — | 0190-sliders.js |
| niceStep | 13237 | 6 | — | 0190-sliders.js |
| engineNum | 13244 | 3 | — | 0190-sliders.js |
| fmt | 13248 | 7 | — | 0190-sliders.js |
| gridValues | 13257 | 8 | — | 0190-sliders.js |
| viewOk | 13266 | 4 | — | 0190-sliders.js |
| draw | 13270 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13381 | 27 | — | 0190-sliders.js |
| shortValue | 13410 | 10 | — | 0190-sliders.js |
| zoom | 13420 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13451 | 134 | — | 0190-sliders.js |
| showPoint | 13585 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13611 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13657 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13658 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13663 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13679 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13683 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13684 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13699 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13725 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13732 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13747 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13788 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13792 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13793 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13795 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13804 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13815 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13826 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13837 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13861 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13874 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13895 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13902 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13909 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13928 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13946 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13948 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13961 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13988 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13990 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13995 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14008 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14016 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14018 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14037 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14060 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14066 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14073 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14092 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14118 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14130 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14143 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14150 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14151 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14153 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14154 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14160 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14177 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14204 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14271 | 56 | — | 0230-area.js |
| syncAreaBox | 14328 | 8 | — | 0230-area.js |
| setAreaOpen | 14338 | 11 | — | 0230-area.js |
| revToggled | 14351 | 11 | — | 0230-area.js |
| revFailed | 14370 | 6 | — | 0230-area.js |
| revLit | 14376 | 1 | — | 0230-area.js |
| revTo3d | 14377 | 25 | — | 0230-area.js |
| revHint | 14404 | 5 | — | 0230-area.js |
| revReady | 14411 | 7 | — | 0230-area.js |
| buildShapes | 14422 | 27 | — | 0230-area.js |
| buildShapes2d | 14449 | 1 | — | 0230-area.js |
| drawShape2d | 14452 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14463 | 19 | — | 0230-area.js |
| areaG | 14482 | 1 | — | 0230-area.js |
| areaTyped | 14486 | 1 | — | 0230-area.js |
| areaPairChanged | 14487 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14554 | 16 | — | 0230-area.js |
| findCrossings | 14572 | 32 | — | 0230-area.js |
| niceNumber | 14606 | 14 | — | 0230-area.js |
| short | 14620 | 1 | — | 0230-area.js |
| numberPart | 14622 | 4 | — | 0230-area.js |
| splitRoots | 14627 | 8 | — | 0230-area.js |
| computeArea | 14638 | 9 | — | 0230-area.js |
| areaKey | 14648 | 4 | — | 0230-area.js |
| showAreaMode | 14652 | 7 | — | 0230-area.js |
| setAreaMode | 14659 | 11 | — | 0230-area.js |
| revealArea | 14671 | 9 | — | 0230-area.js |
| computeAreaOnly | 14681 | 72 | — | 0230-area.js |
| numberPartVec | 14753 | 1 | — | 0230-area.js |
| seriesY | 14756 | 11 | — | 0230-area.js |
| drawArea | 14767 | 88 | — | 0230-area.js |
| fmtK | 14856 | 5 | — | 0230-area.js |
| revState | 14862 | 4 | — | 0230-area.js |
| revUndoable | 14866 | 12 | — | 0230-area.js |
| revRestore | 14878 | 7 | — | 0230-area.js |
| revOpen | 14886 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14905 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14906 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14908 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14911 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14920 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14923 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14935 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14969 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14976 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14984 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15004 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15014 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15018 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15073 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15075 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15213 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15240 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15319 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15461 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15493 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15506 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15522 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15523 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15525 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15537 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15550 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15557 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15561 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15572 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15778 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15795 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15961 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15979 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15982 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16006 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16026 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16033 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16058 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16071 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16137 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16250 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16285 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16298 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16327 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16349 | 1 | — | 0260-volume.js |
| shapeTo3d | 16351 | 7 | — | 0260-volume.js |
| buildVolume3d | 16358 | 141 | — | 0260-volume.js |
| volumeAuto | 16501 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16513 | 5 | — | 0260-volume.js |
| drawSphere | 16520 | 25 | — | 0260-volume.js |
| clearVolume | 16546 | 8 | — | 0260-volume.js |
| setVolumeShade | 16556 | 14 | — | 0260-volume.js |
| solidNow | 16578 | 7 | — | 0260-volume.js |
| showSolidValues | 16585 | 17 | — | 0260-volume.js |
| solidRefresh | 16603 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16608 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16615 | 30 | — | 0260-volume.js |
| volumeSetup | 16646 | 10 | — | 0260-volume.js |
| realRegion | 16666 | 9 | — | 0260-volume.js |
| findRealRegion | 16675 | 58 | — | 0260-volume.js |
| signChanges | 16734 | 9 | — | 0260-volume.js |
| polar | 16743 | 1 | — | 0260-volume.js |
| regionExpr | 16746 | 6 | — | 0260-volume.js |
| regionNumeric | 16754 | 10 | — | 0260-volume.js |
| regionDigits | 16765 | 1 | — | 0260-volume.js |
| regionExact | 16771 | 1 | — | 0260-volume.js |
| regionIntegral | 16774 | 9 | — | 0260-volume.js |
| aboutValue | 16784 | 1 | — | 0260-volume.js |
| computeVolume | 16787 | 32 | — | 0260-volume.js |
| encOffer | 16822 | 9 | — | 0260-volume.js |
| computeSurface | 16833 | 64 | — | 0260-volume.js |
| encD | 16920 | 1 | — | 0260-volume.js |
| encGrid | 16922 | 5 | — | 0260-volume.js |
| encParts | 16928 | 22 | — | 0260-volume.js |
| encEdge | 16952 | 14 | — | 0260-volume.js |
| nearSimples | 16967 | 12 | — | 0260-volume.js |
| nearSimple | 16979 | 1 | — | 0260-volume.js |
| shiftSq | 16981 | 1 | — | 0260-volume.js |
| encValues | 16983 | 1 | — | 0260-volume.js |
| encRound | 16985 | 39 | — | 0260-volume.js |
| encRect | 17026 | 33 | — | 0260-volume.js |
| encSum | 17061 | 28 | — | 0260-volume.js |
| encNumeric | 17091 | 6 | — | 0260-volume.js |
| encText | 17098 | 12 | — | 0260-volume.js |
| encExpr | 17112 | 13 | — | 0260-volume.js |
| encIntegral | 17127 | 20 | — | 0260-volume.js |
| encRegion | 17150 | 34 | — | 0260-volume.js |
| computeEnclosed | 17185 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17274 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17275 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17289 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17306 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17308 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17407 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17479 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17496 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17496 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17498 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17505 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17520 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17528 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17534 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17568 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17578 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17589 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17673 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17679 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17697 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17770 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17772 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17781 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17806 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17837 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17903 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17923 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17936 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17947 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17948 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17954 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18004 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18005 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18011 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18035 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18044 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18075 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18082 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18085 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18092 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18110 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18114 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18129 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18134 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18135 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18310 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18323 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18373 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18381 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18397 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18431 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18449 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18450 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18457 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18463 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18475 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18480 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18495 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18514 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18535 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18585 | 10 | — | 0290-3d-plot-1.js |
| labText | 18596 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18599 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18600 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18611 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18626 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18631 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18650 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18665 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18694 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18696 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18698 | 1 | — | 0290-3d-plot-1.js |
| digits | 18700 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18710 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18714 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18721 | 29 | — | 0290-3d-plot-1.js |
| digText | 18751 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18760 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18762 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18764 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18768 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18780 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18860 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18869 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18885 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18892 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 19056 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19083 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19112 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19133 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19145 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19158 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19171 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19231 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19234 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19263 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19341 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19372 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19414 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19460 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19467 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19473 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19482 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19487 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19493 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19494 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19495 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19499 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19500 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19501 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19509 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19561 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19585 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19642 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19672 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19703 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19727 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19734 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19789 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19796 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20007 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20026 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20069 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20072 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20073 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20075 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20079 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20085 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20200 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20248 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20268 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20403 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20416 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20473 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20594 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20759 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20802 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21002 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21023 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21025 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21036 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21055 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21086 | 1 | — | 0310-3d-plot-3.js |
| pp | 21088 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21091 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21098 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21108 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21115 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21153 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21193 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21201 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21208 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21238 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21240 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21247 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21264 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21278 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21353 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21468 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21538 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21567 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21620 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21645 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21704 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21716 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21968 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21972 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22755 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22768 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22789 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22820 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23040 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23041 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23043 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23052 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23053 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23055 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23058 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23059 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23065 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23076 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23077 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23090 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23123 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23135 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23155 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23178 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23202 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23223 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23238 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23258 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23283 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23293 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23316 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23345 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23867 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23873 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23875 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23894 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23952 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23956 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23962 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23970 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23982 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24182 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24185 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24188 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24189 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24190 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24216 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24223 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24235 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24244 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24264 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24287 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24293 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24297 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24316 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24354 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24398 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24432 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24434 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24435 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24441 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24443 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24455 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24468 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24480 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24491 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24510 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24523 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24545 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24552 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24564 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24569 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24614 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24642 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24657 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24694 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24762 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24971 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24996 | 14 | — | 0380-user-definitions.js |
| noteNames | 25011 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25027 | 26 | — | 0380-user-definitions.js |
| renameDef | 25057 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25066 | 1 | — | 0380-user-definitions.js |
| openDefs | 25067 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25214 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25222 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25240 | 9 | — | 0390-exchange-rates.js |
| openRates | 25249 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25283 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25293 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25294 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25303 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25314 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25324 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25368 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25388 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25399 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25412 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25425 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25426 | 47 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25476 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25489 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25496 | 12 | — | 0400-history-search-selection.js |
| selMore | 25508 | 61 | — | 0400-history-search-selection.js |
| numbersTo | 25570 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25575 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25586 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25591 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25608 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25613 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25638 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25663 | 12 | — | 0410-memory-keys.js |
| showMemory | 25675 | 4 | — | 0410-memory-keys.js |
| memOp | 25679 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25732 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25749 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25759 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25765 | 5 | — | 0420-what-is-new.js |
| closeNews | 25772 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25773 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25818 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25841 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25842 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25845 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25856 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25858 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25887 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25897 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25902 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25911 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25961 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25963 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25979 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25988 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25996 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26013 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26035 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26053 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26060 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 26076 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26079 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26085 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26094 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26104 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26115 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26138 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26159 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26160 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26174 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26180 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26186 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26201 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26305 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26312 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26340 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26346 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26355 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26362 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26371 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26376 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26381 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26382 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26383 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26392 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26397 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26408 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26415 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26439 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26442 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26459 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26490 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26497 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26500 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26503 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26507 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26518 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26537 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26752 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26770 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26772 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26780 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26783 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26792 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26799 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26806 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26834 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26835 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26839 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26851 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26865 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26927 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26960 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27049 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27062 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27095 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27158 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27160 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27196 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27203 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27205 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27206 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27208 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27208 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27209 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27211 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27213 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27214 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27217 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27221 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27221 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27223 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27224 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27225 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27227 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27229 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27242 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27248 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27251 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27252 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27256 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27317 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27327 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27337 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27440 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27515 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27565 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27638 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27678 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27683 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27689 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27747 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27754 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27756 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27776 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27777 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27778 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27780 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27783 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27784 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27830 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27845 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27849 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27855 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27861 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27907 | 1 | — | 0450-conversion.js |
| fuelFrom | 27908 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27911 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27930 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27932 | 5 | — | 0460-statistics-1.js |
| statNum | 27938 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27953 | 5 | — | 0460-statistics-1.js |
| statVal | 27962 | 4 | — | 0460-statistics-1.js |
| statPlain | 27973 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27994 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28006 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28017 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28030 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28037 | 4 | — | 0460-statistics-1.js |
| statMedian | 28047 | 1 | — | 0460-statistics-1.js |
| statSum | 28051 | 5 | — | 0460-statistics-1.js |
| statOne | 28057 | 17 | — | 0460-statistics-1.js |
| allSame | 28077 | 1 | — | 0460-statistics-1.js |
| statLine | 28080 | 17 | — | 0460-statistics-1.js |
| statR2 | 28099 | 10 | — | 0460-statistics-1.js |
| statModels | 28110 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28229 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28239 | 14 | — | 0460-statistics-1.js |
| slipKey | 28281 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28283 | 155 | — | 0460-statistics-1.js |
| importDecode | 28453 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28470 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28491 | 7 | — | 0460-statistics-1.js |
| importParse | 28499 | 33 | — | 0460-statistics-1.js |
| importFailText | 28532 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28543 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28558 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28633 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28657 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28663 | 2 | — | 0460-statistics-1.js |
| noteWord | 28666 | 1 | — | 0460-statistics-1.js |
| noteUses | 28668 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28677 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29328 | 9 | — | 0460-statistics-1.js |
| DISTS | 29338 | 7 | — | 0460-statistics-1.js |
| distCheck | 29347 | 7 | — | 0460-statistics-1.js |
| distPdf | 29355 | 14 | — | 0460-statistics-1.js |
| distMoments | 29387 | 7 | — | 0470-statistics-2.js |
| distRange | 29394 | 8 | — | 0470-statistics-2.js |
| distExpr | 29408 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29425 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29468 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29496 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29512 | 8 | — | 0470-statistics-2.js |
| tickNum | 29520 | 1 | — | 0470-statistics-2.js |
| binStep | 29524 | 10 | — | 0470-statistics-2.js |
| statPoly | 29535 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29556 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29558 | 1 | — | 0470-statistics-2.js |
| statsWith | 29562 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29568 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30268 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30631 | 1 | — | 0480-tools-1.js |
| toolMatches | 30632 | 6 | — | 0480-tools-1.js |
| toolTexts | 30643 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30656 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30665 | 4 | — | 0480-tools-1.js |
| toolMoment | 30674 | 1 | — | 0480-tools-1.js |
| toolCopy | 30675 | 1 | — | 0480-tools-1.js |
| toolKeep | 30676 | 1 | — | 0480-tools-1.js |
| toolMemo | 30678 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30679 | 1 | — | 0480-tools-1.js |
| itApi | 30680 | 8 | — | 0480-tools-1.js |
| loadCAD | 30689 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30695 | 4 | — | 0480-tools-1.js |
| cadApi | 30699 | 12 | — | 0480-tools-1.js |
| openCAD | 30711 | 4 | — | 0480-tools-1.js |
| pickCad | 30717 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30742 | 8 | — | 0480-tools-1.js |
| cadArrived | 30750 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30777 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30780 | 4 | — | 0480-tools-1.js |
| arApi | 30786 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30793 | 3 | — | 0480-tools-1.js |
| loadTech | 30799 | 4 | — | 0480-tools-1.js |
| jsonOf | 30803 | 1 | — | 0480-tools-1.js |
| techApi | 30804 | 23 | — | 0480-tools-1.js |
| openTech | 30827 | 3 | — | 0480-tools-1.js |
| addToolLine | 30832 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 30845 | 1 | — | 0480-tools-1.js |
| itKindOf | 30850 | 15 | — | 0480-tools-1.js |
| itWork | 30865 | 4 | — | 0480-tools-1.js |
| itPreview | 30870 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30879 | 6 | — | 0480-tools-1.js |
| updateItBand | 30888 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30904 | 3 | — | 0480-tools-1.js |
| useTool | 30907 | 11 | — | 0480-tools-1.js |
| toolRow | 30918 | 5 | — | 0480-tools-1.js |
| openTools | 30923 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30966 | 2 | — | 0480-tools-1.js |
| PV | 30969 | 23 | — | 0480-tools-1.js |
| PHYS | 30994 | 144 | — | 0480-tools-1.js |
| sigDigits | 31139 | 8 | — | 0480-tools-1.js |
| sigRound | 31149 | 13 | — | 0480-tools-1.js |
| unitShow | 31163 | 1 | — | 0480-tools-1.js |
| supNum | 31164 | 1 | — | 0480-tools-1.js |
| unitDim | 31167 | 8 | — | 0480-tools-1.js |
| physValue | 31177 | 11 | — | 0480-tools-1.js |
| physParse | 31189 | 6 | — | 0480-tools-1.js |
| physSolve | 31196 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31236 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31433 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31434 | 1 | — | 0480-tools-1.js |
| prRng | 31437 | 5 | — | 0480-tools-1.js |
| prGcd | 31442 | 1 | — | 0480-tools-1.js |
| prQ | 31443 | 1 | — | 0480-tools-1.js |
| prQtext | 31444 | 1 | — | 0480-tools-1.js |
| prPoly | 31447 | 9 | — | 0480-tools-1.js |
| prMake | 31457 | 75 | — | 0480-tools-1.js |
| prSteps | 31533 | 1 | — | 0480-tools-1.js |
| prAsk | 31534 | 6 | — | 0480-tools-1.js |
| prAnswer | 31541 | 8 | — | 0480-tools-1.js |
| prParts | 31550 | 7 | — | 0480-tools-1.js |
| prJudge | 31558 | 23 | — | 0480-tools-1.js |
| prHint | 31582 | 11 | — | 0480-tools-1.js |
| prRedo | 31593 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31594 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31595 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31599 | 2 | — | 0480-tools-1.js |
| prIsIT | 31601 | 1 | — | 0480-tools-1.js |
| prSub | 31602 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31603 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31604 | 76 | — | 0480-tools-1.js |
| prAskIT | 31680 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31706 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31718 | 18 | — | 0480-tools-1.js |
| prHintIT | 31737 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31765 | 32 | — | 0480-tools-1.js |
| itGoName | 31913 | 6 | — | 0490-tools-2.js |
| itGo | 31919 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31924 | 23 | — | 0490-tools-2.js |
| openITIndex | 31947 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31961 | 13 | — | 0490-tools-2.js |
| prPrint | 31974 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31984 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32094 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32178 | 1 | — | 0490-tools-2.js |
| cardOf | 32187 | 1 | — | 0490-tools-2.js |
| levelName | 32188 | 1 | — | 0490-tools-2.js |
| openLearn | 32189 | 30 | — | 0490-tools-2.js |
| cardGraph | 32220 | 34 | — | 0490-tools-2.js |
| cardExample | 32257 | 18 | — | 0490-tools-2.js |
| cardSection | 32275 | 1 | — | 0490-tools-2.js |
| symLearned | 32292 | 1 | — | 0490-tools-2.js |
| symDictInto | 32293 | 26 | — | 0490-tools-2.js |
| symExample | 32321 | 5 | — | 0490-tools-2.js |
| symSlider | 32327 | 25 | — | 0490-tools-2.js |
| openSymCard | 32353 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32380 | 33 | — | 0490-tools-2.js |
| openCard | 32414 | 34 | — | 0490-tools-2.js |
| autoArgs | 32449 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32459 | 27 | — | 0490-tools-2.js |
| keyWhere | 32490 | 8 | — | 0490-tools-2.js |
| howShown | 32498 | 1 | — | 0490-tools-2.js |
| howGo | 32499 | 1 | — | 0490-tools-2.js |
| howRow | 32500 | 9 | — | 0490-tools-2.js |
| cardForLine | 32510 | 24 | — | 0490-tools-2.js |
| cardKeys | 32535 | 1 | — | 0490-tools-2.js |
| cardHow | 32540 | 7 | — | 0490-tools-2.js |
| lsE | 32548 | 1 | — | 0490-tools-2.js |
| lsS | 32549 | 1 | — | 0490-tools-2.js |
| lessonFill | 32560 | 10 | — | 0490-tools-2.js |
| prHow | 32571 | 1 | — | 0490-tools-2.js |
| unitSheet | 32574 | 10 | — | 0490-tools-2.js |
| newestLine | 32587 | 1 | — | 0490-tools-2.js |
| openToolId | 32588 | 1 | — | 0490-tools-2.js |
| open3dTry | 32589 | 7 | — | 0490-tools-2.js |
| needLine | 32596 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32597 | 36 | — | 0490-tools-2.js |
| openAppCard | 32633 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32652 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32657 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32665 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32677 | 8 | — | 0500-lists.js |
| openLists | 32685 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32695 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32752 | 2 | — | 0510-result-actions.js |
| copyActs | 32754 | 1 | — | 0510-result-actions.js |
| valueSheet | 32755 | 6 | — | 0510-result-actions.js |
| resultSheet | 32763 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32777 | 7 | — | 0510-result-actions.js |
| keepResult | 32789 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32956 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33158 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33191 | 10 | — | 0520-settings.js |
| fitBar | 33205 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33216 | 10 | — | 0520-settings.js |
| precisionSheet | 33227 | 14 | — | 0520-settings.js |
| cycle | 33241 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33267 | 5 | — | 0530-about.js |
| shareApp | 33273 | 6 | — | 0530-about.js |
| sendFeedback | 33281 | 9 | — | 0530-about.js |
| openAbout | 33290 | 51 | — | 0530-about.js |
| loadLicenses | 33342 | 10 | — | 0530-about.js |
| openLicenses | 33352 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33382 | 1 | — | 0540-pro.js |
| proPrompt | 33388 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33425 | 5 | — | 0540-pro.js |
| openTerms | 33433 | 1 | — | 0540-pro.js |
| cautionLine | 33439 | 4 | — | 0540-pro.js |
| joinSentences | 33444 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33449 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33461 | 1 | — | 0540-pro.js |
| PRO_LINE | 33463 | 24 | — | 0540-pro.js |
| PRO_INFO | 33488 | 32 | — | 0540-pro.js |
| proFeatures | 33524 | 7 | — | 0540-pro.js |
| proIco | 33554 | 6 | — | 0540-pro.js |
| freeFeatures | 33561 | 6 | — | 0540-pro.js |
| openPro | 33567 | 7 | — | 0540-pro.js |
| proStrip | 33578 | 18 | — | 0540-pro.js |
| fillPro | 33596 | 78 | — | 0540-pro.js |
| buyPro | 33674 | 4 | — | 0540-pro.js |
| restorePro | 33678 | 5 | — | 0540-pro.js |
| proChanged | 33684 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33700 | 30 | — | 0550-export.js |
| plainNumber | 33731 | 5 | — | 0550-export.js |
| clearHistImport | 33744 | 4 | histImport | 0550-export.js |
| importHistory | 33748 | 6 | histImport | 0550-export.js |
| csvContext | 33769 | 6 | — | 0550-export.js |
| readContext | 33775 | 13 | — | 0550-export.js |
| mapSnapshot | 33788 | 1 | — | 0550-export.js |
| fitFormOk | 33793 | 1 | — | 0550-export.js |
| histArith | 33794 | 16 | — | 0550-export.js |
| histValueOk | 33810 | 1 | — | 0550-export.js |
| histDec | 33818 | 1 | — | 0550-export.js |
| histKindCell | 33824 | 1 | — | 0550-export.js |
| histSolFits | 33830 | 7 | — | 0550-export.js |
| histValueFits | 33840 | 14 | — | 0550-export.js |
| histToolFromFile | 33858 | 15 | — | 0550-export.js |
| histKeyExpr | 33874 | 1 | — | 0550-export.js |
| histFromComma | 33876 | 7 | — | 0550-export.js |
| histFromFile | 33887 | 6 | — | 0550-export.js |
| histExprFromFile | 33896 | 4 | — | 0550-export.js |
| histMinute | 33902 | 1 | — | 0550-export.js |
| histFileSame | 33915 | 24 | — | 0550-export.js |
| histAnswerKey | 33942 | 6 | — | 0550-export.js |
| histSameLine | 33948 | 7 | — | 0550-export.js |
| renumberRead | 33959 | 13 | histNo | 0550-export.js |
| histTimeFromFile | 33973 | 6 | — | 0550-export.js |
| parseHistoryFile | 33980 | 69 | — | 0550-export.js |
| histCsvKey | 34056 | 1 | — | 0550-export.js |
| readHistoryFile | 34065 | 69 | histPinned | 0550-export.js |
| historyFileText | 34138 | 1 | — | 0550-export.js |
| exportHistory | 34141 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34172 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34177 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34185 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34195 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34201 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34210 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34228 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34258 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34281 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34288 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34323 | 7 | — | 0570-back-pause.js |
| resetKeys | 34334 | 20 | — | 0570-back-pause.js |
| resetSheet | 34354 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34379 | 12 | — | 0570-back-pause.js |
| undoReady | 34393 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34397 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34399 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34402 | 7 | — | 0570-back-pause.js |
| resetAll | 34409 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34439 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34445 | 10 | — | 0570-back-pause.js |
| resetUndo | 34455 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34515 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34524 | 9 | — | 0570-back-pause.js |
| plainObj | 34533 | 1 | — | 0570-back-pause.js |
| nameOk | 34535 | 1 | — | 0570-back-pause.js |
| textOk | 34536 | 1 | — | 0570-back-pause.js |
| defVarOk | 34537 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34538 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34541 | 2 | — | 0570-back-pause.js |
| backupValue | 34544 | 51 | — | 0570-back-pause.js |
| backupCheck | 34598 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34647 | 4 | — | 0570-back-pause.js |
| utf8Size | 34672 | 10 | — | 0570-back-pause.js |
| megabytes | 34682 | 1 | — | 0570-back-pause.js |
| groupedInt | 34683 | 1 | — | 0570-back-pause.js |
| backupOver | 34685 | 35 | — | 0570-back-pause.js |
| backupData | 34721 | 23 | — | 0570-back-pause.js |
| backupExport | 34744 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34781 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34795 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34813 | 13 | — | 0570-back-pause.js |
| backupArrived | 34827 | 7 | — | 0570-back-pause.js |
| backupSheet | 34835 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34865 | 12 | — | 0570-back-pause.js |
| backupApply | 34877 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34925 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34926 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34959 | 3 | — | 0580-boot.js |
| activeSkin | 34962 | 1 | — | 0580-boot.js |
| skinFace | 34964 | 6 | — | 0580-boot.js |
| openSettingAt | 34971 | 8 | — | 0580-boot.js |
| openThemes | 34980 | 5 | — | 0580-boot.js |
| closeSkinTip | 34990 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34991 | 21 | skinTip | 0580-boot.js |
| tellBars | 35015 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35025 | 7 | — | 0580-boot.js |
| addKeyHint | 35033 | 4 | — | 0580-boot.js |
| syncKeyHints | 35037 | 6 | — | 0580-boot.js |
| fitKeyHints | 35045 | 13 | — | 0580-boot.js |
| applyTheme | 35059 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35090 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35114 | 20 | — | 0580-boot.js |
| chooseLanguage | 35137 | 5 | — | 0580-boot.js |
| langAutoLabel | 35143 | 5 | — | 0580-boot.js |
| langAutoNote | 35148 | 1 | — | 0580-boot.js |
| setLanguage | 35149 | 25 | — | 0580-boot.js |
| boot | 35198 | 28 | — | 0580-boot.js |
| startupMark | 35231 | 8 | — | 0580-boot.js |
| startEngine | 35239 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
