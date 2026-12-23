# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,777、ページの関数の一番上の関数 1,606、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22952 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30761 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29790 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24338 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5249 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22696 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27648 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25766 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34270 | 205 | settings | 0520-settings.js |
| openPlot | 13584 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16502 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24983 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21782 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32519 | 193 | tools | 0480-tools-1.js |
| openWhole | 9018 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19096 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31499 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20775 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19862 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16725 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21574 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29390 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11351 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26075 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32273 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17290 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16247 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 16001 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14286 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21248 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11513 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1687 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2678 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27882 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1561 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10773 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1694 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2184 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2419 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26248 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8152 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2643 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26376 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29663 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1691 | 46 | 2 | keepLine, releaseKept |
| histSel | 1669 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1696 | 7 | 2 | liveCell, liveCellOff |
| page | 1978 | 7 | 2 | setPage, settingsChanged |
| sugData | 12427 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36405 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1669 | 4 | 2 | closeNews, showNews |
| memory | 1671 | 4 | 2 | memAdd, memOp |
| fromBand | 1697 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 539 | 3 | 2 | ansAgain, ansBack |
| committing | 5226 | 3 | 2 | commit, commitWork |
| stopping | 5226 | 3 | 2 | commit, commitWork |
| skinTip | 36470 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1669 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1696 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1767 | 2 | 2 | autoFold, foldKeys |
| refitT | 755 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 836 | 1 | 2 | openSettings, saveSettings |
| livePending | 1695 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5226 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11886 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12427 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35091 | 1 | 2 | clearHistImport, importHistory |
| S | 804 | 80 | 1 | openSettings |
| NF | 875 | 45 | 1 | applyNumFmt |
| commaMode | 875 | 35 | 1 | applyNumFmt |
| engineReady | 3243 | 11 | 1 | startEngine |
| ansNos | 1578 | 8 | 1 | setAnsNos |
| PRO | 1128 | 6 | 1 | proChanged |
| keysFolded | 2228 | 6 | 1 | foldKeys |
| dualKeys | 2184 | 5 | 1 | applyDualKeys |
| histTouching | 1710 | 4 | 1 | histTouchEnd |
| rpnKeys | 2137 | 4 | 1 | buildKeypad |
| digitsSeen | 27092 | 4 | 1 | digitsMark |
| histReveal | 1700 | 3 | 1 | revealHistLine |
| pinch | 1827 | 3 | 1 | bindPinch |
| engineName | 34604 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 549 | 2 | 1 | setAnsFromPage |
| liveRes | 1695 | 2 | 1 | showPreview |
| progEl | 2356 | 2 | 1 | progBand |
| previewTimer | 3243 | 2 | 1 | exprChanged |
| busyTimer | 5226 | 2 | 1 | commitWork |
| flashTimer | 5523 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 755 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 555 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 733 | 1 | — | 0040-settings.js |
| clampText | 734 | 1 | — | 0040-settings.js |
| textFactor | 735 | 1 | — | 0040-settings.js |
| textScale | 736 | 1 | — | 0040-settings.js |
| histScale | 737 | 1 | — | 0040-settings.js |
| wrapMode | 745 | 1 | — | 0040-settings.js |
| wrapChars | 746 | 1 | — | 0040-settings.js |
| applyWrap | 747 | 5 | — | 0040-settings.js |
| applyTextSize | 756 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 772 | 5 | refitT | 0040-settings.js |
| setTextFactor | 779 | 8 | — | 0040-settings.js |
| saveSettings | 837 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 857 | 4 | — | 0050-number-format.js |
| localeFormat | 864 | 11 | — | 0050-number-format.js |
| groupLike | 882 | 14 | — | 0050-number-format.js |
| applyNumFmt | 897 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 929 | 14 | — | 0050-number-format.js |
| isDigit | 943 | 1 | — | 0050-number-format.js |
| ungroupDots | 949 | 5 | — | 0050-number-format.js |
| toInternal | 954 | 10 | — | 0050-number-format.js |
| basedPoint | 965 | 1 | — | 0050-number-format.js |
| toDisplay | 967 | 8 | — | 0050-number-format.js |
| mathSource | 992 | 13 | — | 0050-number-format.js |
| commaMath | 1006 | 17 | — | 0050-number-format.js |
| decSign | 1024 | 1 | — | 0050-number-format.js |
| digitSpaces | 1036 | 22 | — | 0050-number-format.js |
| groupedRun | 1061 | 11 | — | 0050-number-format.js |
| inverseProblem | 1075 | 7 | — | 0050-number-format.js |
| formatProblem | 1083 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1129 | 8 | — | 0060-pro.js |
| proOffered | 1137 | 1 | — | 0060-pro.js |
| hasPro | 1138 | 1 | — | 0060-pro.js |
| proGate | 1209 | 6 | — | 0060-pro.js |
| maxPrecision | 1215 | 1 | — | 0060-pro.js |
| try3dLeft | 1225 | 4 | — | 0060-pro.js |
| can3d | 1229 | 1 | — | 0060-pro.js |
| may3d | 1231 | 1 | — | 0060-pro.js |
| open3dOk | 1233 | 6 | — | 0060-pro.js |
| startTry3d | 1239 | 6 | — | 0060-pro.js |
| endTry3d | 1246 | 7 | — | 0060-pro.js |
| showTry3d | 1253 | 1 | — | 0060-pro.js |
| trycadLeft | 1258 | 1 | — | 0060-pro.js |
| trycadMark | 1262 | 1 | — | 0060-pro.js |
| trycadWasOn | 1263 | 1 | — | 0060-pro.js |
| cadOk | 1264 | 12 | — | 0060-pro.js |
| endTrycad | 1276 | 6 | — | 0060-pro.js |
| left3d | 1284 | 6 | — | 0060-pro.js |
| reviewApi | 1314 | 4 | — | 0060-pro.js |
| reviewRec | 1318 | 1 | — | 0060-pro.js |
| installTime | 1326 | 6 | — | 0060-pro.js |
| reviewWhy | 1333 | 22 | — | 0060-pro.js |
| reviewMoment | 1356 | 6 | — | 0060-pro.js |
| askReview | 1362 | 6 | — | 0060-pro.js |
| reviewNote | 1368 | 1 | — | 0060-pro.js |
| noteUse | 1374 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1379 | 9 | — | 0060-pro.js |
| reviewDone | 1389 | 7 | — | 0060-pro.js |
| decimalsOnly | 1403 | 1 | — | 0060-pro.js |
| optsFor | 1404 | 4 | — | 0060-pro.js |
| addNotes | 1411 | 4 | — | 0060-pro.js |
| exactBeside | 1418 | 4 | — | 0060-pro.js |
| plainerForms | 1422 | 16 | — | 0060-pro.js |
| engineOpts | 1438 | 7 | — | 0060-pro.js |
| timeLimit | 1468 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1486 | 14 | — | 0070-history.js |
| histLineCheck | 1526 | 16 | — | 0070-history.js |
| validAnsNo | 1542 | 1 | — | 0070-history.js |
| histNoOf | 1560 | 1 | — | 0070-history.js |
| numberLines | 1563 | 6 | histNo | 0070-history.js |
| ansSkip | 1577 | 1 | — | 0070-history.js |
| setAnsNos | 1586 | 4 | ansNos | 0070-history.js |
| ansOf | 1592 | 13 | — | 0070-history.js |
| ansFollowHistory | 1607 | 12 | — | 0070-history.js |
| ansNowIndex | 1620 | 6 | — | 0070-history.js |
| toAsk | 1641 | 1 | — | 0070-history.js |
| askUses | 1642 | 16 | — | 0070-history.js |
| saveHistoryNow | 1659 | 1 | — | 0070-history.js |
| trimHistory | 1662 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1721 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1727 | 1 | — | 0080-elements-1.js |
| histUser | 1728 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1729 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1755 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1770 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1781 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1803 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1809 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1828 | 1 | — | 0080-elements-1.js |
| pinchApply | 1831 | 9 | — | 0080-elements-1.js |
| freezeLong | 1844 | 9 | — | 0080-elements-1.js |
| thawLong | 1853 | 1 | — | 0080-elements-1.js |
| bindPinch | 1854 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1964 | 1 | — | 0080-elements-1.js |
| makeKey | 2003 | 44 | — | 0080-elements-1.js |
| bindPress | 2050 | 26 | — | 0080-elements-1.js |
| openVarPop | 2079 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2093 | 1 | — | 0080-elements-1.js |
| symPage | 2097 | 23 | — | 0080-elements-1.js |
| symFields | 2121 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2138 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2186 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2209 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2210 | 12 | — | 0080-elements-1.js |
| foldKeys | 2229 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2245 | 35 | — | 0080-elements-1.js |
| setPage | 2280 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2293 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2306 | 9 | — | 0080-elements-1.js |
| progOn | 2326 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2327 | 4 | — | 0080-elements-1.js |
| progType | 2332 | 7 | — | 0080-elements-1.js |
| progInt | 2340 | 5 | — | 0080-elements-1.js |
| progParts | 2345 | 11 | — | 0080-elements-1.js |
| progBand | 2357 | 10 | progEl | 0080-elements-1.js |
| progSave | 2367 | 1 | — | 0080-elements-1.js |
| rpnClean | 2383 | 9 | — | 0080-elements-1.js |
| rpnItem | 2393 | 8 | — | 0080-elements-1.js |
| rpnLine | 2402 | 1 | — | 0080-elements-1.js |
| rpnFill | 2404 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2411 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2418 | 1 | — | 0080-elements-1.js |
| rpnSave | 2420 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2421 | 1 | — | 0080-elements-1.js |
| rpnKey | 2425 | 7 | — | 0080-elements-1.js |
| rpnArg | 2435 | 14 | — | 0080-elements-1.js |
| rpnWork | 2452 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2462 | 1 | — | 0080-elements-1.js |
| rpnTake | 2463 | 15 | — | 0080-elements-1.js |
| rpnOp | 2478 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2503 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2514 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2525 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2531 | 7 | — | 0080-elements-1.js |
| rpnShown | 2542 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2555 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2586 | 6 | — | 0080-elements-1.js |
| progRefresh | 2593 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2598 | 37 | — | 0080-elements-1.js |
| offerUndo | 2644 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2649 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2667 | 8 | — | 0080-elements-1.js |
| tgt | 2679 | 1 | — | 0080-elements-1.js |
| targetChanged | 2680 | 1 | — | 0080-elements-1.js |
| boxSelected | 2682 | 1 | — | 0080-elements-1.js |
| insert | 2683 | 32 | — | 0080-elements-1.js |
| naturalKey | 2720 | 17 | — | 0080-elements-1.js |
| naturalMove | 2739 | 11 | — | 0080-elements-1.js |
| mlOn | 2757 | 1 | — | 0080-elements-1.js |
| mlSetup | 2768 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2797 | 1 | — | 0080-elements-1.js |
| mlFromField | 2800 | 12 | — | 0080-elements-1.js |
| mlChanged | 2813 | 12 | — | 0080-elements-1.js |
| mlWords | 2826 | 5 | — | 0080-elements-1.js |
| mlTeX | 2836 | 15 | — | 0080-elements-1.js |
| mlInsert | 2852 | 11 | — | 0080-elements-1.js |
| mlAction | 2864 | 9 | — | 0080-elements-1.js |
| action | 2873 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2963 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3081 | 14 | — | 0080-elements-1.js |
| autosize | 3095 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3117 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3124 | 15 | — | 0080-elements-1.js |
| revealX | 3139 | 15 | — | 0080-elements-1.js |
| focusExpr | 3154 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3172 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3205 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3221 | 12 | — | 0090-elements-2.js |
| normalizeField | 3233 | 7 | — | 0090-elements-2.js |
| noteField | 3250 | 9 | — | 0090-elements-2.js |
| stepField | 3259 | 13 | — | 0090-elements-2.js |
| syncTyping | 3274 | 1 | — | 0090-elements-2.js |
| exprChanged | 3275 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3296 | 1 | — | 0090-elements-2.js |
| asRead | 3297 | 1 | — | 0090-elements-2.js |
| treeProblem | 3299 | 15 | — | 0090-elements-2.js |
| isOpen | 3315 | 1 | — | 0090-elements-2.js |
| updateMathView | 3319 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3349 | 8 | — | 0090-elements-2.js |
| mathMarks | 3360 | 9 | — | 0090-elements-2.js |
| naturalSource | 3372 | 8 | — | 0090-elements-2.js |
| revealAt | 3380 | 10 | — | 0090-elements-2.js |
| revealIn | 3391 | 5 | — | 0090-elements-2.js |
| inputNotes | 3431 | 82 | — | 0090-elements-2.js |
| withNotes | 3514 | 10 | — | 0090-elements-2.js |
| previewFor | 3526 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3553 | 9 | — | 0090-elements-2.js |
| previewRefs | 3565 | 9 | — | 0090-elements-2.js |
| runPreview | 3574 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3611 | 16 | — | 0090-elements-2.js |
| shownText | 3628 | 6 | — | 0090-elements-2.js |
| displayResult | 3634 | 6 | — | 0090-elements-2.js |
| copyResultText | 3642 | 5 | — | 0090-elements-2.js |
| latexOf | 3650 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3684 | 20 | — | 0090-elements-2.js |
| ungroupText | 3706 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3712 | 4 | — | 0090-elements-2.js |
| resultText | 3716 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3727 | 40 | — | 0090-elements-2.js |
| supText | 3780 | 1 | — | 0090-elements-2.js |
| topApprox | 3782 | 13 | — | 0090-elements-2.js |
| resultLines | 3796 | 7 | — | 0090-elements-2.js |
| hasUnits | 3804 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3810 | 7 | — | 0090-elements-2.js |
| numberNodes | 3820 | 41 | — | 0090-elements-2.js |
| plainInto | 3862 | 14 | — | 0090-elements-2.js |
| groupText | 3882 | 14 | — | 0090-elements-2.js |
| mathWords | 3900 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3964 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3995 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4032 | 7 | — | 0090-elements-2.js |
| showResult | 4039 | 20 | — | 0090-elements-2.js |
| showReply | 4059 | 1 | — | 0090-elements-2.js |
| fitLines | 4062 | 27 | — | 0090-elements-2.js |
| isMathWord | 4092 | 1 | — | 0090-elements-2.js |
| mathResult | 4095 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4236 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4237 | 6 | — | 0090-elements-2.js |
| endsOpen | 4244 | 1 | — | 0090-elements-2.js |
| localMessage | 4245 | 13 | — | 0090-elements-2.js |
| sayable | 4266 | 1 | — | 0090-elements-2.js |
| POLE | 4267 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4268 | 1 | — | 0090-elements-2.js |
| typedCall | 4270 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4281 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4293 | 1 | — | 0100-giac-1.js |
| casKind | 4294 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4313 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4325 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4335 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4345 | 10 | — | 0100-giac-1.js |
| casHint | 4356 | 13 | — | 0100-giac-1.js |
| casLoad | 4372 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4376 | 9 | — | 0100-giac-1.js |
| casFailText | 4387 | 1 | — | 0100-giac-1.js |
| casPlain | 4394 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4395 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4400 | 6 | — | 0100-giac-1.js |
| casSame | 4408 | 5 | — | 0100-giac-1.js |
| casNum | 4429 | 6 | — | 0100-giac-1.js |
| casClose | 4437 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4442 | 1 | — | 0100-giac-1.js |
| listOf | 4443 | 1 | — | 0100-giac-1.js |
| casCheck | 4444 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4552 | 5 | — | 0100-giac-1.js |
| casDefinite | 4562 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4614 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4646 | 23 | — | 0100-giac-1.js |
| topSplit | 4670 | 9 | — | 0100-giac-1.js |
| casAngled | 4685 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4691 | 12 | — | 0100-giac-1.js |
| casSigned | 4706 | 9 | — | 0100-giac-1.js |
| casTry | 4715 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4850 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4871 | 58 | — | 0100-giac-1.js |
| topArgs | 4930 | 10 | — | 0100-giac-1.js |
| orderNote | 4944 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4947 | 1 | — | 0100-giac-1.js |
| engineForm | 4948 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4949 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4950 | 44 | — | 0100-giac-1.js |
| exactAgain | 5005 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5016 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5053 | 15 | — | 0100-giac-1.js |
| quantityName | 5068 | 1 | — | 0100-giac-1.js |
| dimText | 5070 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5082 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5087 | 25 | — | 0100-giac-1.js |
| showPreview | 5120 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5132 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5133 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5134 | 36 | — | 0100-giac-1.js |
| inchHint | 5173 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5184 | 1 | — | 0100-giac-1.js |
| symbolNote | 5187 | 20 | — | 0100-giac-1.js |
| inchNote | 5207 | 11 | — | 0100-giac-1.js |
| cutMessage | 5219 | 6 | — | 0100-giac-1.js |
| commit | 5237 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5249 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5517 | 1 | — | 0100-giac-1.js |
| keptStale | 5518 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5520 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5524 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5531 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5575 | 19 | — | 0100-giac-1.js |
| releaseKept | 5596 | 31 | kept | 0100-giac-1.js |
| keptCut | 5633 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5681 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5705 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5715 | 16 | — | 0100-giac-1.js |
| definitionMade | 5731 | 30 | — | 0100-giac-1.js |
| setInput | 5761 | 9 | — | 0100-giac-1.js |
| hasAns | 5776 | 1 | — | 0110-giac-2.js |
| ansResolved | 5777 | 13 | — | 0110-giac-2.js |
| ansAgain | 5795 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5819 | 7 | — | 0110-giac-2.js |
| announce | 5851 | 7 | — | 0110-giac-2.js |
| formBoxes | 5884 | 1 | — | 0110-giac-2.js |
| cfRow | 5886 | 1 | — | 0110-giac-2.js |
| cfCol | 5887 | 1 | — | 0110-giac-2.js |
| cfOp | 5888 | 1 | — | 0110-giac-2.js |
| cfBig | 5889 | 1 | — | 0110-giac-2.js |
| cfT | 5890 | 1 | — | 0110-giac-2.js |
| cfLbl | 5891 | 1 | — | 0110-giac-2.js |
| textWidth | 5991 | 1 | — | 0110-giac-2.js |
| cfTeX | 5993 | 1 | — | 0110-giac-2.js |
| renderTeX | 5994 | 4 | — | 0110-giac-2.js |
| scanBox | 6002 | 11 | — | 0110-giac-2.js |
| boxText | 6014 | 5 | — | 0110-giac-2.js |
| isName | 6019 | 1 | — | 0110-giac-2.js |
| asUnknown | 6022 | 5 | — | 0110-giac-2.js |
| formUnknown | 6030 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6032 | 9 | — | 0110-giac-2.js |
| formVar | 6042 | 5 | — | 0110-giac-2.js |
| formValue | 6047 | 10 | — | 0110-giac-2.js |
| eqNames | 6058 | 4 | — | 0110-giac-2.js |
| countEq | 6062 | 1 | — | 0110-giac-2.js |
| formProblems | 6064 | 36 | — | 0110-giac-2.js |
| formMissing | 6101 | 9 | — | 0110-giac-2.js |
| openForm | 6111 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6234 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6296 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6320 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6370 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6374 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6409 | 7 | — | 0110-giac-2.js |
| showCellPos | 6416 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6421 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6449 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6459 | 1 | — | 0110-giac-2.js |
| buildEquations | 6460 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6494 | 2 | — | 0110-giac-2.js |
| removeEquation | 6496 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6507 | 6 | — | 0110-giac-2.js |
| eqSide | 6514 | 5 | — | 0110-giac-2.js |
| solveExpr | 6519 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6533 | 4 | — | 0110-giac-2.js |
| closeForm | 6537 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6549 | 4 | — | 0110-giac-2.js |
| focusBox | 6556 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6565 | 11 | — | 0110-giac-2.js |
| formEnter | 6579 | 17 | — | 0110-giac-2.js |
| formChanged | 6596 | 67 | — | 0110-giac-2.js |
| revealResult | 6667 | 14 | — | 0110-giac-2.js |
| formInsert | 6682 | 17 | — | 0110-giac-2.js |
| formCalculate | 6699 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6732 | 8 | — | 0110-giac-2.js |
| formRestore | 6740 | 8 | — | 0110-giac-2.js |
| formRemember | 6749 | 19 | — | 0110-giac-2.js |
| keepDraft | 6771 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6776 | 5 | — | 0110-giac-2.js |
| formStep | 6782 | 14 | — | 0110-giac-2.js |
| formClear | 6796 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6807 | 23 | — | 0110-giac-2.js |
| matrixCells | 6831 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6841 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6854 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6871 | 11 | — | 0110-giac-2.js |
| pasteValue | 6884 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6892 | 10 | — | 0110-giac-2.js |
| pastedValues | 6903 | 12 | — | 0110-giac-2.js |
| pasteText | 6917 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6923 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6990 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6999 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7028 | 27 | — | 0110-giac-2.js |
| parseBlock | 7055 | 17 | — | 0110-giac-2.js |
| formPaste | 7072 | 42 | — | 0110-giac-2.js |
| splitTop | 7116 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7127 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7170 | 8 | — | 0110-giac-2.js |
| hasX | 7184 | 1 | — | 0110-giac-2.js |
| r6 | 7185 | 1 | — | 0110-giac-2.js |
| eqVars | 7186 | 4 | — | 0110-giac-2.js |
| formGraphable | 7190 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7210 | 11 | — | 0110-giac-2.js |
| around | 7221 | 1 | — | 0110-giac-2.js |
| pairText | 7222 | 1 | — | 0110-giac-2.js |
| formGraph | 7223 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7307 | 11 | — | 0120-giac-3.js |
| plotSystem | 7319 | 15 | — | 0120-giac-3.js |
| matrixRows | 7345 | 15 | — | 0120-giac-3.js |
| graphRoute | 7360 | 32 | — | 0120-giac-3.js |
| graphOf | 7392 | 23 | — | 0120-giac-3.js |
| graphLabel | 7416 | 2 | — | 0120-giac-3.js |
| plottable | 7423 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7432 | 1 | — | 0120-giac-3.js |
| beforeClose | 7434 | 4 | — | 0120-giac-3.js |
| selectBox | 7440 | 17 | — | 0120-giac-3.js |
| firstPart | 7459 | 5 | — | 0120-giac-3.js |
| referenceParts | 7477 | 1 | — | 0120-giac-3.js |
| referenceText | 7478 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7479 | 1 | — | 0120-giac-3.js |
| lineRefs | 7481 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7482 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7504 | 16 | — | 0120-giac-3.js |
| rowValue | 7550 | 7 | — | 0120-giac-3.js |
| insertText | 7560 | 8 | — | 0120-giac-3.js |
| wrapValue | 7568 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7582 | 7 | — | 0120-giac-3.js |
| roundHowText | 7590 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7596 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7621 | 4 | — | 0120-giac-3.js |
| wideDec | 7628 | 1 | — | 0120-giac-3.js |
| withZeros | 7630 | 5 | — | 0120-giac-3.js |
| sureZeros | 7636 | 9 | — | 0120-giac-3.js |
| halfUlp | 7646 | 6 | — | 0120-giac-3.js |
| keptValue | 7659 | 7 | — | 0120-giac-3.js |
| applyUnc | 7668 | 12 | — | 0120-giac-3.js |
| settlePM | 7684 | 1 | — | 0120-giac-3.js |
| settleUnc | 7689 | 22 | — | 0120-giac-3.js |
| pmRight | 7729 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7730 | 1 | — | 0120-giac-3.js |
| lossKind | 7731 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7746 | 1 | — | 0120-giac-3.js |
| lossFound | 7749 | 17 | — | 0120-giac-3.js |
| settleLoss | 7768 | 31 | — | 0120-giac-3.js |
| lossPreview | 7801 | 6 | — | 0120-giac-3.js |
| decParts | 7809 | 6 | — | 0120-giac-3.js |
| sigDigits | 7816 | 1 | — | 0120-giac-3.js |
| roundSig | 7818 | 12 | — | 0120-giac-3.js |
| decAgree | 7831 | 7 | — | 0120-giac-3.js |
| curPrecision | 7839 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7843 | 1 | — | 0120-giac-3.js |
| ansBack | 7859 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7877 | 1 | — | 0120-giac-3.js |
| bigGet | 7883 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7886 | 1 | — | 0120-giac-3.js |
| bigTried | 7887 | 1 | — | 0120-giac-3.js |
| hpGet | 7888 | 1 | — | 0120-giac-3.js |
| selUnc | 7892 | 5 | — | 0120-giac-3.js |
| lineUsable | 7898 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7900 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7904 | 5 | — | 0120-giac-3.js |
| refApprox | 7910 | 12 | — | 0120-giac-3.js |
| refineRefs | 7926 | 31 | — | 0120-giac-3.js |
| askExact | 7963 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7971 | 10 | — | 0120-giac-3.js |
| knowSure | 7983 | 25 | — | 0120-giac-3.js |
| sureRefs | 8009 | 1 | — | 0120-giac-3.js |
| lineAgain | 8015 | 1 | — | 0120-giac-3.js |
| bigExact | 8016 | 29 | — | 0120-giac-3.js |
| endsWithValue | 8058 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8070 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8076 | 4 | — | 0120-giac-3.js |
| insertResult | 8081 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8119 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8128 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8130 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8136 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8137 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8145 | 1 | — | 0120-giac-3.js |
| renderHistory | 8153 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8192 | 4 | — | 0120-giac-3.js |
| drawOlder | 8196 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8211 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8215 | 12 | — | 0120-giac-3.js |
| historyItem | 8228 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8291 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8317 | 16 | — | 0120-giac-3.js |
| oneItems | 8339 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8340 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8341 | 11 | — | 0120-giac-3.js |
| oneLines | 8352 | 14 | — | 0120-giac-3.js |
| edgeFade | 8368 | 6 | — | 0120-giac-3.js |
| fadeSel | 8378 | 1 | — | 0120-giac-3.js |
| fadesIn | 8379 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8392 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8401 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8427 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8478 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8479 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8487 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8521 | 92 | — | 0120-giac-3.js |
| functionOfX | 8616 | 8 | — | 0120-giac-3.js |
| outerParens | 8625 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8644 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8703 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8713 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8723 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8736 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8740 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8752 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8765 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8768 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8788 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8794 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8795 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8802 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8831 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8832 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8836 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8856 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8971 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9018 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9207 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9272 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9304 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9325 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10437 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10449 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10472 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10475 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10481 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10482 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10499 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10503 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10504 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10516 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10527 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10589 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10628 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10757 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10799 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10806 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10807 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10820 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10821 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10822 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10828 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10854 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10862 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10928 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10970 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10979 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10988 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10997 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11007 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11021 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11037 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11042 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11054 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11055 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11057 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11060 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11067 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11079 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11080 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11082 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11091 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11106 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11117 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11118 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11135 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11151 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11166 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11180 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11181 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11183 | 43 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11231 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11249 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11257 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11278 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11279 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11290 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11303 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11337 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11351 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11505 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11514 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11532 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11541 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11562 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11568 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11589 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11595 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11605 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11620 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11652 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11657 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11696 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11725 | 17 | — | 0150-a-line-of-the.js |
| panel | 11744 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11789 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11858 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11866 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11887 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11892 | 14 | — | 0160-examples.js |
| runStarter | 11906 | 6 | nextOpts | 0160-examples.js |
| useExample | 12056 | 5 | — | 0160-examples.js |
| openExamples | 12061 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12095 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12130 | 7 | — | 0170-catalogs.js |
| catName | 12174 | 1 | — | 0170-catalogs.js |
| openCatalog | 12293 | 73 | — | 0170-catalogs.js |
| catalogRow | 12366 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12400 | 11 | — | 0170-catalogs.js |
| useItem | 12411 | 5 | — | 0170-catalogs.js |
| unitText | 12453 | 5 | — | 0170-catalogs.js |
| loadSugData | 12458 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12465 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12493 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12509 | 15 | — | 0170-catalogs.js |
| unitsIn | 12526 | 14 | — | 0170-catalogs.js |
| unitNote | 12540 | 1 | — | 0170-catalogs.js |
| conversionChips | 12556 | 13 | — | 0170-catalogs.js |
| nameChips | 12571 | 40 | — | 0170-catalogs.js |
| unitCategory | 12612 | 4 | — | 0170-catalogs.js |
| showSuggest | 12616 | 11 | — | 0170-catalogs.js |
| applySuggest | 12628 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12649 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12691 | 62 | — | 0170-catalogs.js |
| argContext | 12758 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12776 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12812 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12840 | 1 | — | 0180-plot.js |
| topParts | 12842 | 12 | — | 0180-plot.js |
| topEquals | 12855 | 9 | — | 0180-plot.js |
| lineItems | 12867 | 28 | — | 0180-plot.js |
| equal2dKey | 12899 | 1 | — | 0180-plot.js |
| equal2dFor | 12900 | 9 | — | 0180-plot.js |
| plotItems | 12909 | 7 | — | 0180-plot.js |
| itemDefines | 12919 | 1 | — | 0180-plot.js |
| boxKind | 12933 | 1 | — | 0180-plot.js |
| tRange | 12935 | 1 | — | 0180-plot.js |
| sampleCurve | 12937 | 27 | — | 0180-plot.js |
| marchCells | 12966 | 48 | — | 0180-plot.js |
| gridAxis | 13014 | 1 | — | 0180-plot.js |
| computeImplicit | 13016 | 50 | — | 0180-plot.js |
| implicitWindow | 13067 | 8 | — | 0180-plot.js |
| shownExpr | 13078 | 1 | — | 0180-plot.js |
| setItems | 13079 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13120 | 1 | — | 0190-sliders.js |
| sliderLetters | 13122 | 13 | — | 0190-sliders.js |
| withSliders | 13136 | 4 | — | 0190-sliders.js |
| sliderOf | 13143 | 9 | — | 0190-sliders.js |
| sliderSet | 13152 | 5 | — | 0190-sliders.js |
| sliderValues | 13157 | 5 | — | 0190-sliders.js |
| sliderShown | 13162 | 1 | — | 0190-sliders.js |
| sliderBox | 13165 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13291 | 22 | — | 0190-sliders.js |
| sliderGif | 13315 | 39 | — | 0190-sliders.js |
| frameWithBand | 13355 | 12 | — | 0190-sliders.js |
| closedCurve | 13369 | 6 | — | 0190-sliders.js |
| selfCrossings | 13381 | 35 | — | 0190-sliders.js |
| crossesItself | 13416 | 38 | — | 0190-sliders.js |
| overlapShare | 13457 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13493 | 1 | — | 0190-sliders.js |
| curveValue | 13494 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13510 | 23 | — | 0190-sliders.js |
| computeCurves | 13533 | 12 | — | 0190-sliders.js |
| curvesBox | 13546 | 8 | — | 0190-sliders.js |
| drawCurves | 13554 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13574 | 10 | — | 0190-sliders.js |
| openPlot | 13584 | 204 | — | 0190-sliders.js |
| openPlotWith | 13796 | 30 | — | 0190-sliders.js |
| askEngine | 13832 | 4 | — | 0190-sliders.js |
| numValue | 13840 | 5 | — | 0190-sliders.js |
| exactText | 13846 | 4 | — | 0190-sliders.js |
| withoutC | 13853 | 8 | — | 0190-sliders.js |
| applyPending | 13862 | 45 | — | 0190-sliders.js |
| compute | 13907 | 98 | — | 0190-sliders.js |
| autoView | 14005 | 50 | — | 0190-sliders.js |
| ctlRoom | 14056 | 4 | — | 0190-sliders.js |
| withoutRoom | 14061 | 5 | — | 0190-sliders.js |
| gifRoom | 14067 | 5 | — | 0190-sliders.js |
| niceStep | 14072 | 6 | — | 0190-sliders.js |
| engineNum | 14079 | 3 | — | 0190-sliders.js |
| fmt | 14083 | 7 | — | 0190-sliders.js |
| gridValues | 14092 | 8 | — | 0190-sliders.js |
| viewOk | 14101 | 4 | — | 0190-sliders.js |
| draw | 14105 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14216 | 27 | — | 0190-sliders.js |
| shortValue | 14245 | 10 | — | 0190-sliders.js |
| zoom | 14255 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14286 | 134 | — | 0190-sliders.js |
| showPoint | 14420 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14446 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14494 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14495 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14500 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14516 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14520 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14521 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14536 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14565 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14575 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14596 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14648 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14652 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14653 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14655 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14659 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14670 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14681 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14692 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14717 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14732 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14753 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14760 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14767 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14786 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14804 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14806 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14819 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14846 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14848 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14853 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14866 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14874 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14876 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14895 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14918 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14924 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14932 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14951 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14982 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14994 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15007 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15009 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15014 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15020 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15021 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15023 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15024 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15031 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 15049 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15076 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15144 | 62 | — | 0230-area.js |
| syncAreaBox | 15207 | 8 | — | 0230-area.js |
| setAreaOpen | 15217 | 11 | — | 0230-area.js |
| revToggled | 15230 | 11 | — | 0230-area.js |
| revFailed | 15249 | 6 | — | 0230-area.js |
| revLit | 15255 | 1 | — | 0230-area.js |
| revTo3d | 15256 | 25 | — | 0230-area.js |
| revHint | 15283 | 13 | — | 0230-area.js |
| revReady | 15298 | 7 | — | 0230-area.js |
| buildShapes | 15309 | 27 | — | 0230-area.js |
| buildShapes2d | 15336 | 1 | — | 0230-area.js |
| drawShape2d | 15339 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15350 | 23 | — | 0230-area.js |
| areaG | 15373 | 1 | — | 0230-area.js |
| areaTyped | 15377 | 1 | — | 0230-area.js |
| areaPairChanged | 15378 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15450 | 16 | — | 0230-area.js |
| findCrossings | 15470 | 34 | — | 0230-area.js |
| crossingsOver | 15507 | 12 | — | 0230-area.js |
| niceNumber | 15521 | 14 | — | 0230-area.js |
| short | 15535 | 1 | — | 0230-area.js |
| numberPart | 15537 | 4 | — | 0230-area.js |
| splitRoots | 15542 | 8 | — | 0230-area.js |
| computeArea | 15553 | 11 | — | 0230-area.js |
| areaKey | 15565 | 4 | — | 0230-area.js |
| showAreaMode | 15569 | 7 | — | 0230-area.js |
| setAreaMode | 15576 | 11 | — | 0230-area.js |
| revealArea | 15588 | 9 | — | 0230-area.js |
| computeAreaOnly | 15598 | 75 | — | 0230-area.js |
| seriesY | 15675 | 11 | — | 0230-area.js |
| drawArea | 15686 | 88 | — | 0230-area.js |
| fmtK | 15775 | 5 | — | 0230-area.js |
| revState | 15781 | 4 | — | 0230-area.js |
| revUndoable | 15785 | 12 | — | 0230-area.js |
| revRestore | 15797 | 7 | — | 0230-area.js |
| revOpen | 15805 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15824 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15825 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15827 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15832 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15844 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15847 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15861 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15895 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15902 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15910 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15930 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15940 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15944 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15999 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16001 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16139 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16166 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16247 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16391 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16423 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16436 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16452 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16453 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16455 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16467 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16480 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16487 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16491 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16502 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16708 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16725 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16891 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16909 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16912 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16936 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16956 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16963 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16988 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17001 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17067 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17181 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17216 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17229 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17259 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17281 | 1 | — | 0260-volume.js |
| shapeTo3d | 17283 | 7 | — | 0260-volume.js |
| buildVolume3d | 17290 | 143 | — | 0260-volume.js |
| volumeAuto | 17435 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17447 | 6 | — | 0260-volume.js |
| drawSphere | 17455 | 25 | — | 0260-volume.js |
| clearVolume | 17481 | 8 | — | 0260-volume.js |
| setVolumeShade | 17491 | 15 | — | 0260-volume.js |
| solidNow | 17514 | 7 | — | 0260-volume.js |
| showSolidValues | 17521 | 17 | — | 0260-volume.js |
| solidRefresh | 17539 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17544 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17551 | 30 | — | 0260-volume.js |
| volumeSetup | 17582 | 10 | — | 0260-volume.js |
| realRegion | 17602 | 10 | — | 0260-volume.js |
| findRealRegion | 17612 | 58 | — | 0260-volume.js |
| signChanges | 17671 | 9 | — | 0260-volume.js |
| polar | 17680 | 1 | — | 0260-volume.js |
| regionExpr | 17683 | 6 | — | 0260-volume.js |
| regionNumeric | 17691 | 10 | — | 0260-volume.js |
| regionDigits | 17702 | 1 | — | 0260-volume.js |
| regionExact | 17708 | 1 | — | 0260-volume.js |
| regionIntegral | 17711 | 9 | — | 0260-volume.js |
| aboutValue | 17721 | 1 | — | 0260-volume.js |
| computeVolume | 17724 | 32 | — | 0260-volume.js |
| encOffer | 17759 | 9 | — | 0260-volume.js |
| computeSurface | 17770 | 64 | — | 0260-volume.js |
| encD | 17857 | 1 | — | 0260-volume.js |
| encGrid | 17859 | 5 | — | 0260-volume.js |
| encParts | 17865 | 22 | — | 0260-volume.js |
| encEdge | 17889 | 14 | — | 0260-volume.js |
| nearSimples | 17904 | 12 | — | 0260-volume.js |
| nearSimple | 17916 | 1 | — | 0260-volume.js |
| shiftSq | 17918 | 1 | — | 0260-volume.js |
| encValues | 17920 | 1 | — | 0260-volume.js |
| encRound | 17922 | 39 | — | 0260-volume.js |
| encRect | 17963 | 33 | — | 0260-volume.js |
| encSum | 17998 | 28 | — | 0260-volume.js |
| encNumeric | 18028 | 6 | — | 0260-volume.js |
| encText | 18035 | 12 | — | 0260-volume.js |
| encExpr | 18049 | 13 | — | 0260-volume.js |
| encIntegral | 18064 | 20 | — | 0260-volume.js |
| encRegion | 18087 | 34 | — | 0260-volume.js |
| computeEnclosed | 18122 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18212 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18213 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18226 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18238 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18259 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18261 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18360 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18432 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18449 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18449 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18451 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18458 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18473 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18481 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18487 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18521 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18531 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18543 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18627 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18633 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18642 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18715 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18717 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18726 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18751 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18782 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18848 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18868 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18881 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18892 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18893 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18899 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18949 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18950 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18956 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18980 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18989 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19020 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19027 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19030 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19037 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19055 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19059 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19083 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19090 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19095 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19096 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19280 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19293 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19343 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19351 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19367 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19401 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19419 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19420 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19427 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19433 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19445 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19450 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19465 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19484 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19505 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19555 | 10 | — | 0290-3d-plot-1.js |
| labText | 19566 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19569 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19570 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19581 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19596 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19601 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19620 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19635 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19664 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19666 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19668 | 1 | — | 0290-3d-plot-1.js |
| digits | 19670 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19680 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19684 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19691 | 29 | — | 0290-3d-plot-1.js |
| digText | 19721 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19730 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19732 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19734 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19738 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19750 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19830 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19839 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19855 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19862 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20035 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20062 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20091 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20112 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20124 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20137 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20150 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20210 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20213 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20242 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20320 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20351 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20393 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20439 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20446 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20452 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20461 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20466 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20472 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20473 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20474 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20478 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20479 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20480 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20488 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20540 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20564 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20621 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20651 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20682 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20706 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20713 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20768 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20775 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20986 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21005 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21048 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21051 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21052 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21054 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21058 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21064 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21179 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21228 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21248 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21383 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21396 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21453 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21574 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21739 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21782 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21982 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22003 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22005 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22016 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22035 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22066 | 1 | — | 0310-3d-plot-3.js |
| pp | 22068 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22071 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22078 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22088 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22095 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22133 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22173 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22181 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22188 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22218 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22220 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22227 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22244 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22258 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22333 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22448 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22518 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22547 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22600 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22625 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22684 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22696 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22948 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22952 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23735 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23748 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23769 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23800 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24020 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24021 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24023 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24032 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24033 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24035 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24038 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24039 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24045 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24056 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24057 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24070 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24103 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24117 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24137 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24160 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24184 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24205 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24220 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24240 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24266 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24276 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24299 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24312 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24338 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24868 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24874 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24876 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24895 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24953 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24957 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24963 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24971 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24983 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25186 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25189 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25192 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25193 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25194 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25220 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25227 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25239 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25248 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25268 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25291 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25297 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25301 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25320 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25358 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25402 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25436 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25438 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25439 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25445 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25447 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25459 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25472 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25484 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25495 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25514 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25527 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25549 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25556 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25568 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25573 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25618 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25646 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25661 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25698 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25766 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25979 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26004 | 14 | — | 0380-user-definitions.js |
| noteNames | 26019 | 10 | — | 0380-user-definitions.js |
| defineAgain | 26035 | 26 | — | 0380-user-definitions.js |
| renameDef | 26065 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26074 | 1 | — | 0380-user-definitions.js |
| openDefs | 26075 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26222 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26230 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26249 | 9 | — | 0390-exchange-rates.js |
| openRates | 26258 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26292 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26302 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26303 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26312 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26323 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26333 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26377 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26398 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26410 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26423 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26436 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26437 | 28 | — | 0400-history-search-selection.js |
| selKey | 26470 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26471 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26495 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26520 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26528 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26556 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26564 | 12 | — | 0400-history-search-selection.js |
| selMore | 26576 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26649 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26654 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26666 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26667 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26683 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26692 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26717 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26742 | 12 | — | 0410-memory-keys.js |
| showMemory | 26754 | 6 | — | 0410-memory-keys.js |
| memOp | 26766 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26783 | 3 | — | 0410-memory-keys.js |
| memAdd | 26786 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26837 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26854 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26864 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26870 | 5 | — | 0420-what-is-new.js |
| closeNews | 26877 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26878 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26923 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26946 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26947 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26950 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26961 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26963 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26992 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27002 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27007 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27016 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27066 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27068 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27084 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27093 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27102 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27120 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27142 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27160 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27169 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27186 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27189 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27195 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27204 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27214 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27225 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27249 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27270 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27271 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27285 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27291 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27297 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27312 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27416 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27423 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27451 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27457 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27466 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27473 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27482 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27487 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27492 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27493 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27494 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27503 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27508 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27519 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27526 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27550 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27553 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27570 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27601 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27608 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27611 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27614 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27618 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27629 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27648 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27867 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27885 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27887 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27895 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27898 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27907 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27914 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27921 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27949 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27950 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27954 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27966 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27980 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28042 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28075 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28164 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28177 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28210 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28273 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28275 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28311 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28318 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28320 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28321 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28323 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28323 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28324 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28326 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28328 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28329 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28332 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28336 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28336 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28338 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28339 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28340 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28342 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28344 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28357 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28363 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28366 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28367 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28371 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28432 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28442 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28452 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28555 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28630 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28680 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28753 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28793 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28798 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28804 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28862 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28869 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28871 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28891 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28892 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28893 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28895 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28898 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28899 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28945 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28960 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28964 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28970 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28976 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29022 | 1 | — | 0450-conversion.js |
| fuelFrom | 29023 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29026 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29045 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29047 | 5 | — | 0460-statistics-1.js |
| statNum | 29053 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29068 | 5 | — | 0460-statistics-1.js |
| statVal | 29077 | 4 | — | 0460-statistics-1.js |
| statPlain | 29089 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29100 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29112 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29124 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29137 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29144 | 4 | — | 0460-statistics-1.js |
| statMedian | 29154 | 1 | — | 0460-statistics-1.js |
| statSum | 29158 | 5 | — | 0460-statistics-1.js |
| statOne | 29164 | 17 | — | 0460-statistics-1.js |
| allSame | 29184 | 1 | — | 0460-statistics-1.js |
| statLine | 29187 | 17 | — | 0460-statistics-1.js |
| statR2 | 29206 | 10 | — | 0460-statistics-1.js |
| statModels | 29217 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29336 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29346 | 14 | — | 0460-statistics-1.js |
| slipKey | 29388 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29390 | 155 | — | 0460-statistics-1.js |
| importDecode | 29560 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29577 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29598 | 7 | — | 0460-statistics-1.js |
| importParse | 29606 | 33 | — | 0460-statistics-1.js |
| importFailText | 29639 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29650 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29665 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29740 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29764 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29770 | 2 | — | 0460-statistics-1.js |
| noteWord | 29774 | 1 | — | 0460-statistics-1.js |
| noteUses | 29776 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29790 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30466 | 9 | — | 0460-statistics-1.js |
| DISTS | 30476 | 7 | — | 0460-statistics-1.js |
| distCheck | 30485 | 7 | — | 0460-statistics-1.js |
| distPdf | 30493 | 14 | — | 0460-statistics-1.js |
| distMoments | 30528 | 7 | — | 0470-statistics-2.js |
| distRange | 30535 | 8 | — | 0470-statistics-2.js |
| distExpr | 30549 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30566 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30609 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30637 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30653 | 8 | — | 0470-statistics-2.js |
| tickNum | 30661 | 1 | — | 0470-statistics-2.js |
| binStep | 30665 | 10 | — | 0470-statistics-2.js |
| statPoly | 30676 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30697 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30699 | 1 | — | 0470-statistics-2.js |
| statsNow | 30705 | 1 | — | 0470-statistics-2.js |
| statsWith | 30712 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30724 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30747 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30761 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31499 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31884 | 1 | — | 0480-tools-1.js |
| toolMatches | 31885 | 6 | — | 0480-tools-1.js |
| toolTexts | 31896 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31909 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31918 | 4 | — | 0480-tools-1.js |
| toolMoment | 31927 | 1 | — | 0480-tools-1.js |
| toolCopy | 31928 | 1 | — | 0480-tools-1.js |
| toolKeep | 31929 | 1 | — | 0480-tools-1.js |
| toolMemo | 31931 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31932 | 1 | — | 0480-tools-1.js |
| itApi | 31933 | 8 | — | 0480-tools-1.js |
| loadCAD | 31942 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31948 | 4 | — | 0480-tools-1.js |
| cadApi | 31952 | 12 | — | 0480-tools-1.js |
| openCAD | 31964 | 4 | — | 0480-tools-1.js |
| pickCad | 31970 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31995 | 8 | — | 0480-tools-1.js |
| cadArrived | 32003 | 26 | — | 0480-tools-1.js |
| loadAR | 32030 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32033 | 4 | — | 0480-tools-1.js |
| arApi | 32039 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32046 | 3 | — | 0480-tools-1.js |
| loadTech | 32052 | 4 | — | 0480-tools-1.js |
| jsonOf | 32056 | 1 | — | 0480-tools-1.js |
| techApi | 32057 | 23 | — | 0480-tools-1.js |
| openTech | 32080 | 3 | — | 0480-tools-1.js |
| addToolLine | 32085 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32099 | 1 | — | 0480-tools-1.js |
| itKindOf | 32104 | 15 | — | 0480-tools-1.js |
| itWork | 32119 | 4 | — | 0480-tools-1.js |
| itPreview | 32124 | 8 | — | 0480-tools-1.js |
| itCommit | 32133 | 8 | — | 0480-tools-1.js |
| updateItBand | 32144 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32160 | 3 | — | 0480-tools-1.js |
| useTool | 32163 | 11 | — | 0480-tools-1.js |
| toolRow | 32174 | 5 | — | 0480-tools-1.js |
| openTools | 32179 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32245 | 2 | — | 0480-tools-1.js |
| PV | 32248 | 23 | — | 0480-tools-1.js |
| PHYS | 32273 | 144 | — | 0480-tools-1.js |
| sigDigits | 32418 | 8 | — | 0480-tools-1.js |
| sigRound | 32428 | 13 | — | 0480-tools-1.js |
| unitShow | 32442 | 1 | — | 0480-tools-1.js |
| supNum | 32443 | 1 | — | 0480-tools-1.js |
| unitDim | 32446 | 8 | — | 0480-tools-1.js |
| physValue | 32456 | 14 | — | 0480-tools-1.js |
| physParse | 32471 | 6 | — | 0480-tools-1.js |
| physSolve | 32478 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32519 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32720 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32721 | 1 | — | 0480-tools-1.js |
| prRng | 32724 | 5 | — | 0480-tools-1.js |
| prGcd | 32729 | 1 | — | 0480-tools-1.js |
| prQ | 32730 | 1 | — | 0480-tools-1.js |
| prQtext | 32731 | 1 | — | 0480-tools-1.js |
| prPoly | 32734 | 9 | — | 0480-tools-1.js |
| prMake | 32744 | 75 | — | 0480-tools-1.js |
| prSteps | 32820 | 1 | — | 0480-tools-1.js |
| prAsk | 32821 | 6 | — | 0480-tools-1.js |
| prAnswer | 32828 | 8 | — | 0480-tools-1.js |
| prParts | 32837 | 7 | — | 0480-tools-1.js |
| prJudge | 32845 | 23 | — | 0480-tools-1.js |
| prHint | 32869 | 11 | — | 0480-tools-1.js |
| prRedo | 32880 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32881 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32882 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32886 | 2 | — | 0480-tools-1.js |
| prIsIT | 32888 | 1 | — | 0480-tools-1.js |
| prSub | 32889 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32890 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32891 | 76 | — | 0480-tools-1.js |
| prAskIT | 32967 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32993 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33005 | 18 | — | 0480-tools-1.js |
| prHintIT | 33024 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33052 | 32 | — | 0480-tools-1.js |
| itGoName | 33200 | 6 | — | 0490-tools-2.js |
| itGo | 33206 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33211 | 23 | — | 0490-tools-2.js |
| openITIndex | 33234 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33248 | 13 | — | 0490-tools-2.js |
| prPrint | 33261 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33271 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33381 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33465 | 1 | — | 0490-tools-2.js |
| cardOf | 33474 | 1 | — | 0490-tools-2.js |
| levelName | 33475 | 1 | — | 0490-tools-2.js |
| openLearn | 33476 | 30 | — | 0490-tools-2.js |
| cardGraph | 33507 | 34 | — | 0490-tools-2.js |
| cardExample | 33545 | 18 | — | 0490-tools-2.js |
| cardSection | 33563 | 1 | — | 0490-tools-2.js |
| symLearned | 33580 | 1 | — | 0490-tools-2.js |
| symDictInto | 33581 | 26 | — | 0490-tools-2.js |
| symExample | 33611 | 7 | — | 0490-tools-2.js |
| symSlider | 33619 | 25 | — | 0490-tools-2.js |
| openSymCard | 33645 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33672 | 33 | — | 0490-tools-2.js |
| openCard | 33706 | 34 | — | 0490-tools-2.js |
| autoArgs | 33741 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33751 | 27 | — | 0490-tools-2.js |
| keyWhere | 33782 | 8 | — | 0490-tools-2.js |
| howShown | 33790 | 1 | — | 0490-tools-2.js |
| howGo | 33791 | 1 | — | 0490-tools-2.js |
| howRow | 33792 | 9 | — | 0490-tools-2.js |
| cardForLine | 33802 | 24 | — | 0490-tools-2.js |
| cardKeys | 33827 | 1 | — | 0490-tools-2.js |
| cardHow | 33832 | 7 | — | 0490-tools-2.js |
| lsE | 33840 | 1 | — | 0490-tools-2.js |
| lsS | 33841 | 1 | — | 0490-tools-2.js |
| lessonFill | 33852 | 10 | — | 0490-tools-2.js |
| prHow | 33863 | 1 | — | 0490-tools-2.js |
| unitSheet | 33866 | 10 | — | 0490-tools-2.js |
| newestLine | 33879 | 1 | — | 0490-tools-2.js |
| openToolId | 33880 | 1 | — | 0490-tools-2.js |
| open3dTry | 33881 | 7 | — | 0490-tools-2.js |
| needLine | 33888 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33889 | 36 | — | 0490-tools-2.js |
| openAppCard | 33925 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33944 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33949 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33957 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33969 | 8 | — | 0500-lists.js |
| openLists | 33977 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33987 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34053 | 2 | — | 0510-result-actions.js |
| copyActs | 34055 | 1 | — | 0510-result-actions.js |
| valueSheet | 34056 | 6 | — | 0510-result-actions.js |
| resultSheet | 34070 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34083 | 7 | — | 0510-result-actions.js |
| keepResult | 34097 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34270 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34475 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34512 | 11 | — | 0520-settings.js |
| fitBar | 34529 | 8 | — | 0520-settings.js |
| fitEntry | 34547 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34563 | 10 | — | 0520-settings.js |
| precisionSheet | 34574 | 14 | — | 0520-settings.js |
| cycle | 34588 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34614 | 5 | — | 0530-about.js |
| shareApp | 34620 | 6 | — | 0530-about.js |
| sendFeedback | 34628 | 9 | — | 0530-about.js |
| openAbout | 34637 | 51 | — | 0530-about.js |
| loadLicenses | 34689 | 10 | — | 0530-about.js |
| openLicenses | 34699 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34729 | 1 | — | 0540-pro.js |
| proPrompt | 34735 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34772 | 5 | — | 0540-pro.js |
| openTerms | 34780 | 1 | — | 0540-pro.js |
| cautionLine | 34786 | 4 | — | 0540-pro.js |
| joinSentences | 34791 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34796 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34808 | 1 | — | 0540-pro.js |
| PRO_LINE | 34810 | 24 | — | 0540-pro.js |
| PRO_INFO | 34835 | 32 | — | 0540-pro.js |
| proFeatures | 34871 | 7 | — | 0540-pro.js |
| proIco | 34901 | 6 | — | 0540-pro.js |
| freeFeatures | 34908 | 6 | — | 0540-pro.js |
| openPro | 34914 | 7 | — | 0540-pro.js |
| proStrip | 34925 | 18 | — | 0540-pro.js |
| fillPro | 34943 | 78 | — | 0540-pro.js |
| buyPro | 35021 | 4 | — | 0540-pro.js |
| restorePro | 35025 | 5 | — | 0540-pro.js |
| proChanged | 35031 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35047 | 30 | — | 0550-export.js |
| plainNumber | 35082 | 4 | — | 0550-export.js |
| clearHistImport | 35094 | 4 | histImport | 0550-export.js |
| importHistory | 35098 | 6 | histImport | 0550-export.js |
| csvContext | 35119 | 6 | — | 0550-export.js |
| readContext | 35125 | 13 | — | 0550-export.js |
| mapSnapshot | 35138 | 1 | — | 0550-export.js |
| fitFormOk | 35143 | 1 | — | 0550-export.js |
| histArith | 35149 | 28 | — | 0550-export.js |
| histValueOk | 35177 | 1 | — | 0550-export.js |
| histDec | 35185 | 1 | — | 0550-export.js |
| histKindCell | 35193 | 1 | — | 0550-export.js |
| histValueCell | 35200 | 1 | — | 0550-export.js |
| histSolFits | 35203 | 9 | — | 0550-export.js |
| histValueFits | 35215 | 21 | — | 0550-export.js |
| histToolFromFile | 35240 | 15 | — | 0550-export.js |
| histKeyExpr | 35256 | 1 | — | 0550-export.js |
| histFromComma | 35258 | 7 | — | 0550-export.js |
| histFromFile | 35269 | 6 | — | 0550-export.js |
| histExprFromFile | 35278 | 4 | — | 0550-export.js |
| histMinute | 35284 | 1 | — | 0550-export.js |
| histFileSame | 35297 | 23 | — | 0550-export.js |
| histAnswerKey | 35323 | 6 | — | 0550-export.js |
| histSameLine | 35332 | 2 | — | 0550-export.js |
| renumberRead | 35338 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35353 | 6 | — | 0550-export.js |
| parseHistoryFile | 35360 | 91 | — | 0550-export.js |
| histCsvKey | 35476 | 1 | — | 0550-export.js |
| readHistoryFile | 35485 | 85 | histPinned | 0550-export.js |
| historyFileText | 35574 | 1 | — | 0550-export.js |
| exportHistory | 35577 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35608 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35613 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35621 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35631 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35637 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35646 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35664 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35694 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35717 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35724 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35759 | 7 | — | 0570-back-pause.js |
| resetKeys | 35770 | 5 | — | 0570-back-pause.js |
| resetSheet | 35775 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35800 | 12 | — | 0570-back-pause.js |
| undoReady | 35814 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35818 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35820 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35823 | 7 | — | 0570-back-pause.js |
| resetAll | 35830 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35860 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35869 | 23 | — | 0570-back-pause.js |
| defsOf | 35892 | 1 | — | 0570-back-pause.js |
| namesGone | 35894 | 10 | — | 0570-back-pause.js |
| putBackLater | 35907 | 7 | — | 0570-back-pause.js |
| lostSheet | 35916 | 10 | — | 0570-back-pause.js |
| resetUndo | 35926 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35987 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35996 | 4 | — | 0570-back-pause.js |
| plainObj | 36000 | 1 | — | 0570-back-pause.js |
| keptInner | 36002 | 1 | — | 0570-back-pause.js |
| nameOk | 36004 | 1 | — | 0570-back-pause.js |
| textOk | 36005 | 1 | — | 0570-back-pause.js |
| defVarOk | 36006 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36007 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36010 | 2 | — | 0570-back-pause.js |
| backupValue | 36013 | 57 | — | 0570-back-pause.js |
| backupCheck | 36073 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36122 | 4 | — | 0570-back-pause.js |
| utf8Size | 36147 | 10 | — | 0570-back-pause.js |
| megabytes | 36157 | 1 | — | 0570-back-pause.js |
| groupedInt | 36158 | 1 | — | 0570-back-pause.js |
| backupOver | 36160 | 35 | — | 0570-back-pause.js |
| backupData | 36196 | 24 | — | 0570-back-pause.js |
| backupExport | 36220 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36257 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36271 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36289 | 13 | — | 0570-back-pause.js |
| backupArrived | 36303 | 7 | — | 0570-back-pause.js |
| backupSheet | 36311 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36341 | 1 | — | 0570-back-pause.js |
| defineEach | 36343 | 12 | — | 0570-back-pause.js |
| backupApply | 36355 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36406 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36407 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36440 | 3 | — | 0580-boot.js |
| activeSkin | 36443 | 1 | — | 0580-boot.js |
| skinFace | 36445 | 6 | — | 0580-boot.js |
| openSettingAt | 36452 | 8 | — | 0580-boot.js |
| openThemes | 36461 | 5 | — | 0580-boot.js |
| closeSkinTip | 36471 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36472 | 21 | skinTip | 0580-boot.js |
| tellBars | 36496 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36506 | 7 | — | 0580-boot.js |
| addKeyHint | 36514 | 4 | — | 0580-boot.js |
| syncKeyHints | 36518 | 6 | — | 0580-boot.js |
| fitKeyHints | 36526 | 13 | — | 0580-boot.js |
| applyTheme | 36540 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36571 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36595 | 20 | — | 0580-boot.js |
| chooseLanguage | 36618 | 5 | — | 0580-boot.js |
| langAutoLabel | 36624 | 5 | — | 0580-boot.js |
| langAutoNote | 36629 | 1 | — | 0580-boot.js |
| setLanguage | 36630 | 25 | — | 0580-boot.js |
| boot | 36679 | 28 | — | 0580-boot.js |
| startupMark | 36712 | 8 | — | 0580-boot.js |
| startEngine | 36720 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
