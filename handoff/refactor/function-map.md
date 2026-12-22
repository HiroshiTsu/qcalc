# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,218、ページの関数の一番上の関数 1,584、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22500 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30278 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29313 | 665 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23873 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22244 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5098 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27172 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25294 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16064 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33736 | 202 | settings | 0520-settings.js |
| openPlot | 13225 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21330 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24512 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32010 | 193 | tools | 0480-tools-1.js |
| openWhole | 8723 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18650 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20324 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19415 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16287 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21122 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31015 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28913 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11010 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25601 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31768 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16852 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15809 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15564 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13902 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20796 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11172 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1533 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2524 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27405 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1405 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10463 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1540 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2030 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2265 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25774 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7871 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2489 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25902 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29186 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1537 | 46 | 2 | keepLine, releaseKept |
| histSel | 1513 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1542 | 7 | 2 | liveCell, liveCellOff |
| page | 1824 | 7 | 2 | setPage, settingsChanged |
| sugData | 12082 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35846 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1513 | 4 | 2 | closeNews, showNews |
| memory | 1515 | 4 | 2 | memAdd, memOp |
| fromBand | 1543 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 494 | 3 | 2 | ansAgain, ansBack |
| committing | 5075 | 3 | 2 | commit, commitWork |
| stopping | 5075 | 3 | 2 | commit, commitWork |
| skinTip | 35911 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1513 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1542 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1613 | 2 | 2 | autoFold, foldKeys |
| refitT | 650 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 731 | 1 | 2 | openSettings, saveSettings |
| livePending | 1541 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5075 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11542 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12082 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34553 | 1 | 2 | clearHistImport, importHistory |
| S | 699 | 79 | 1 | openSettings |
| NF | 770 | 45 | 1 | applyNumFmt |
| commaMode | 770 | 36 | 1 | applyNumFmt |
| engineReady | 3092 | 11 | 1 | startEngine |
| ansNos | 1422 | 8 | 1 | setAnsNos |
| PRO | 992 | 6 | 1 | proChanged |
| keysFolded | 2074 | 6 | 1 | foldKeys |
| dualKeys | 2030 | 5 | 1 | applyDualKeys |
| histTouching | 1556 | 4 | 1 | histTouchEnd |
| rpnKeys | 1983 | 4 | 1 | buildKeypad |
| digitsSeen | 26617 | 4 | 1 | digitsMark |
| histReveal | 1546 | 3 | 1 | revealHistLine |
| pinch | 1673 | 3 | 1 | bindPinch |
| engineName | 34066 | 3 | 1 | startEngine |
| toastTimer | 331 | 2 | 1 | toast |
| ansFromPage | 504 | 2 | 1 | setAnsFromPage |
| liveRes | 1541 | 2 | 1 | showPreview |
| progEl | 2202 | 2 | 1 | progBand |
| previewTimer | 3092 | 2 | 1 | exprChanged |
| busyTimer | 5075 | 2 | 1 | commitWork |
| flashTimer | 5369 | 2 | 1 | flashRecorded |
| heldTimer | 346 | 1 | 1 | heldNote |
| fitScales | 650 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 316 | 1 | — | 0020-helpers.js |
| trf | 319 | 1 | — | 0020-helpers.js |
| debounce | 324 | 1 | — | 0020-helpers.js |
| vibrate | 325 | 1 | — | 0020-helpers.js |
| own | 329 | 1 | — | 0020-helpers.js |
| toast | 334 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 347 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 352 | 4 | — | 0020-helpers.js |
| copyText | 358 | 4 | — | 0020-helpers.js |
| openUrl | 362 | 4 | — | 0020-helpers.js |
| manualLang | 376 | 1 | — | 0020-helpers.js |
| manualUrl | 377 | 1 | — | 0020-helpers.js |
| manualPdf | 378 | 1 | — | 0020-helpers.js |
| loadManual | 379 | 11 | — | 0020-helpers.js |
| openManualWeb | 391 | 4 | — | 0020-helpers.js |
| openManual | 396 | 13 | — | 0020-helpers.js |
| renderManual | 409 | 32 | — | 0020-helpers.js |
| manualGo | 441 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 510 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 628 | 1 | — | 0040-settings.js |
| clampText | 629 | 1 | — | 0040-settings.js |
| textFactor | 630 | 1 | — | 0040-settings.js |
| textScale | 631 | 1 | — | 0040-settings.js |
| histScale | 632 | 1 | — | 0040-settings.js |
| wrapMode | 640 | 1 | — | 0040-settings.js |
| wrapChars | 641 | 1 | — | 0040-settings.js |
| applyWrap | 642 | 5 | — | 0040-settings.js |
| applyTextSize | 651 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 667 | 5 | refitT | 0040-settings.js |
| setTextFactor | 674 | 8 | — | 0040-settings.js |
| saveSettings | 732 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 752 | 4 | — | 0050-number-format.js |
| localeFormat | 759 | 11 | — | 0050-number-format.js |
| groupLike | 777 | 14 | — | 0050-number-format.js |
| applyNumFmt | 792 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 814 | 13 | — | 0050-number-format.js |
| isDigit | 827 | 1 | — | 0050-number-format.js |
| ungroupDots | 833 | 4 | — | 0050-number-format.js |
| toInternal | 837 | 10 | — | 0050-number-format.js |
| toDisplay | 848 | 8 | — | 0050-number-format.js |
| mathSource | 871 | 13 | — | 0050-number-format.js |
| commaMath | 885 | 17 | — | 0050-number-format.js |
| decSign | 903 | 1 | — | 0050-number-format.js |
| digitSpaces | 915 | 21 | — | 0050-number-format.js |
| groupedRun | 939 | 11 | — | 0050-number-format.js |
| formatProblem | 951 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 993 | 8 | — | 0060-pro.js |
| proOffered | 1001 | 1 | — | 0060-pro.js |
| hasPro | 1002 | 1 | — | 0060-pro.js |
| proGate | 1073 | 6 | — | 0060-pro.js |
| maxPrecision | 1079 | 1 | — | 0060-pro.js |
| try3dLeft | 1089 | 4 | — | 0060-pro.js |
| can3d | 1093 | 1 | — | 0060-pro.js |
| may3d | 1095 | 1 | — | 0060-pro.js |
| open3dOk | 1097 | 6 | — | 0060-pro.js |
| startTry3d | 1103 | 6 | — | 0060-pro.js |
| endTry3d | 1110 | 7 | — | 0060-pro.js |
| showTry3d | 1117 | 1 | — | 0060-pro.js |
| trycadLeft | 1122 | 1 | — | 0060-pro.js |
| trycadMark | 1126 | 1 | — | 0060-pro.js |
| trycadWasOn | 1127 | 1 | — | 0060-pro.js |
| cadOk | 1128 | 12 | — | 0060-pro.js |
| endTrycad | 1140 | 6 | — | 0060-pro.js |
| left3d | 1148 | 6 | — | 0060-pro.js |
| reviewApi | 1178 | 4 | — | 0060-pro.js |
| reviewRec | 1182 | 1 | — | 0060-pro.js |
| installTime | 1190 | 6 | — | 0060-pro.js |
| reviewWhy | 1197 | 22 | — | 0060-pro.js |
| reviewMoment | 1220 | 6 | — | 0060-pro.js |
| askReview | 1226 | 6 | — | 0060-pro.js |
| reviewNote | 1232 | 1 | — | 0060-pro.js |
| noteUse | 1238 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1243 | 9 | — | 0060-pro.js |
| reviewDone | 1253 | 7 | — | 0060-pro.js |
| decimalsOnly | 1267 | 1 | — | 0060-pro.js |
| optsFor | 1268 | 4 | — | 0060-pro.js |
| addNotes | 1275 | 4 | — | 0060-pro.js |
| exactBeside | 1282 | 4 | — | 0060-pro.js |
| plainerForms | 1286 | 16 | — | 0060-pro.js |
| engineOpts | 1302 | 7 | — | 0060-pro.js |
| timeLimit | 1312 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1330 | 14 | — | 0070-history.js |
| histLineCheck | 1370 | 16 | — | 0070-history.js |
| validAnsNo | 1386 | 1 | — | 0070-history.js |
| histNoOf | 1404 | 1 | — | 0070-history.js |
| numberLines | 1407 | 6 | histNo | 0070-history.js |
| ansSkip | 1421 | 1 | — | 0070-history.js |
| setAnsNos | 1430 | 4 | ansNos | 0070-history.js |
| ansOf | 1436 | 13 | — | 0070-history.js |
| ansFollowHistory | 1451 | 12 | — | 0070-history.js |
| ansNowIndex | 1464 | 6 | — | 0070-history.js |
| toAsk | 1485 | 1 | — | 0070-history.js |
| askUses | 1486 | 16 | — | 0070-history.js |
| saveHistoryNow | 1503 | 1 | — | 0070-history.js |
| trimHistory | 1506 | 6 | — | 0070-history.js |
| clip | 1518 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1567 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1573 | 1 | — | 0080-elements-1.js |
| histUser | 1574 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1575 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1601 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1616 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1627 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1649 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1655 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1674 | 1 | — | 0080-elements-1.js |
| pinchApply | 1677 | 9 | — | 0080-elements-1.js |
| freezeLong | 1690 | 9 | — | 0080-elements-1.js |
| thawLong | 1699 | 1 | — | 0080-elements-1.js |
| bindPinch | 1700 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1810 | 1 | — | 0080-elements-1.js |
| makeKey | 1849 | 44 | — | 0080-elements-1.js |
| bindPress | 1896 | 26 | — | 0080-elements-1.js |
| openVarPop | 1925 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1939 | 1 | — | 0080-elements-1.js |
| symPage | 1943 | 23 | — | 0080-elements-1.js |
| symFields | 1967 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1984 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2032 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2055 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2056 | 12 | — | 0080-elements-1.js |
| foldKeys | 2075 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2091 | 35 | — | 0080-elements-1.js |
| setPage | 2126 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2139 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2152 | 9 | — | 0080-elements-1.js |
| progOn | 2172 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2173 | 4 | — | 0080-elements-1.js |
| progType | 2178 | 7 | — | 0080-elements-1.js |
| progInt | 2186 | 5 | — | 0080-elements-1.js |
| progParts | 2191 | 11 | — | 0080-elements-1.js |
| progBand | 2203 | 10 | progEl | 0080-elements-1.js |
| progSave | 2213 | 1 | — | 0080-elements-1.js |
| rpnClean | 2229 | 9 | — | 0080-elements-1.js |
| rpnItem | 2239 | 8 | — | 0080-elements-1.js |
| rpnLine | 2248 | 1 | — | 0080-elements-1.js |
| rpnFill | 2250 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2257 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2264 | 1 | — | 0080-elements-1.js |
| rpnSave | 2266 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2267 | 1 | — | 0080-elements-1.js |
| rpnKey | 2271 | 7 | — | 0080-elements-1.js |
| rpnArg | 2281 | 14 | — | 0080-elements-1.js |
| rpnWork | 2298 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2308 | 1 | — | 0080-elements-1.js |
| rpnTake | 2309 | 15 | — | 0080-elements-1.js |
| rpnOp | 2324 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2349 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2360 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2371 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2377 | 7 | — | 0080-elements-1.js |
| rpnShown | 2388 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2401 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2432 | 6 | — | 0080-elements-1.js |
| progRefresh | 2439 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2444 | 37 | — | 0080-elements-1.js |
| offerUndo | 2490 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2495 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2513 | 8 | — | 0080-elements-1.js |
| tgt | 2525 | 1 | — | 0080-elements-1.js |
| targetChanged | 2526 | 1 | — | 0080-elements-1.js |
| boxSelected | 2528 | 1 | — | 0080-elements-1.js |
| insert | 2529 | 32 | — | 0080-elements-1.js |
| naturalKey | 2566 | 17 | — | 0080-elements-1.js |
| naturalMove | 2585 | 11 | — | 0080-elements-1.js |
| mlOn | 2603 | 1 | — | 0080-elements-1.js |
| mlLoad | 2604 | 10 | — | 0080-elements-1.js |
| mlSetup | 2615 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2644 | 1 | — | 0080-elements-1.js |
| mlFromField | 2647 | 12 | — | 0080-elements-1.js |
| mlChanged | 2660 | 12 | — | 0080-elements-1.js |
| mlTidy | 2675 | 5 | — | 0080-elements-1.js |
| mlWords | 2681 | 5 | — | 0080-elements-1.js |
| mlTeX | 2691 | 15 | — | 0080-elements-1.js |
| mlInsert | 2707 | 11 | — | 0080-elements-1.js |
| mlAction | 2719 | 9 | — | 0080-elements-1.js |
| action | 2728 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2818 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2936 | 14 | — | 0080-elements-1.js |
| autosize | 2950 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2972 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2979 | 15 | — | 0080-elements-1.js |
| revealX | 2994 | 15 | — | 0080-elements-1.js |
| focusExpr | 3009 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3027 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3059 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3075 | 7 | — | 0090-elements-2.js |
| normalizeField | 3082 | 7 | — | 0090-elements-2.js |
| noteField | 3099 | 9 | — | 0090-elements-2.js |
| stepField | 3108 | 13 | — | 0090-elements-2.js |
| syncTyping | 3123 | 1 | — | 0090-elements-2.js |
| exprChanged | 3124 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3145 | 1 | — | 0090-elements-2.js |
| updateMathView | 3149 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3179 | 8 | — | 0090-elements-2.js |
| mathMarks | 3190 | 9 | — | 0090-elements-2.js |
| naturalSource | 3202 | 8 | — | 0090-elements-2.js |
| revealAt | 3210 | 10 | — | 0090-elements-2.js |
| revealIn | 3221 | 5 | — | 0090-elements-2.js |
| inputNotes | 3259 | 84 | — | 0090-elements-2.js |
| withNotes | 3344 | 10 | — | 0090-elements-2.js |
| previewFor | 3356 | 25 | — | 0090-elements-2.js |
| previewAnswer | 3382 | 9 | — | 0090-elements-2.js |
| previewRefs | 3394 | 9 | — | 0090-elements-2.js |
| runPreview | 3403 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3438 | 16 | — | 0090-elements-2.js |
| shownText | 3455 | 6 | — | 0090-elements-2.js |
| displayResult | 3461 | 6 | — | 0090-elements-2.js |
| copyResultText | 3469 | 5 | — | 0090-elements-2.js |
| latexOf | 3477 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3511 | 20 | — | 0090-elements-2.js |
| ungroupText | 3533 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3539 | 4 | — | 0090-elements-2.js |
| resultText | 3543 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3554 | 40 | — | 0090-elements-2.js |
| supText | 3607 | 1 | — | 0090-elements-2.js |
| topApprox | 3609 | 13 | — | 0090-elements-2.js |
| resultLines | 3623 | 7 | — | 0090-elements-2.js |
| hasUnits | 3631 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3636 | 7 | — | 0090-elements-2.js |
| numberNodes | 3646 | 41 | — | 0090-elements-2.js |
| plainInto | 3688 | 13 | — | 0090-elements-2.js |
| groupText | 3707 | 14 | — | 0090-elements-2.js |
| mathWords | 3725 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3789 | 8 | — | 0090-elements-2.js |
| mjLoad | 3803 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3823 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3860 | 7 | — | 0090-elements-2.js |
| showResult | 3867 | 20 | — | 0090-elements-2.js |
| showReply | 3887 | 1 | — | 0090-elements-2.js |
| fitLines | 3890 | 27 | — | 0090-elements-2.js |
| mathResult | 3923 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4063 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4064 | 6 | — | 0090-elements-2.js |
| endsOpen | 4071 | 1 | — | 0090-elements-2.js |
| localMessage | 4072 | 13 | — | 0090-elements-2.js |
| sayable | 4093 | 1 | — | 0090-elements-2.js |
| POLE | 4094 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4095 | 1 | — | 0090-elements-2.js |
| typedCall | 4097 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4108 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4121 | 1 | — | 0100-giac-1.js |
| casKind | 4122 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4141 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4153 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4163 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4173 | 10 | — | 0100-giac-1.js |
| casHint | 4184 | 13 | — | 0100-giac-1.js |
| casLoad | 4200 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4204 | 9 | — | 0100-giac-1.js |
| casFailText | 4215 | 1 | — | 0100-giac-1.js |
| casPlain | 4222 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4223 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4228 | 6 | — | 0100-giac-1.js |
| casSame | 4236 | 5 | — | 0100-giac-1.js |
| casNum | 4257 | 6 | — | 0100-giac-1.js |
| casClose | 4265 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4270 | 1 | — | 0100-giac-1.js |
| listOf | 4271 | 1 | — | 0100-giac-1.js |
| casCheck | 4272 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4380 | 5 | — | 0100-giac-1.js |
| casDefinite | 4390 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4442 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4474 | 23 | — | 0100-giac-1.js |
| topSplit | 4498 | 9 | — | 0100-giac-1.js |
| casAngled | 4513 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4519 | 12 | — | 0100-giac-1.js |
| casTry | 4531 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4666 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4685 | 65 | — | 0100-giac-1.js |
| topArgs | 4751 | 10 | — | 0100-giac-1.js |
| engineForm | 4765 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4766 | 77 | — | 0100-giac-1.js |
| exactAgain | 4854 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4865 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4902 | 15 | — | 0100-giac-1.js |
| quantityName | 4917 | 1 | — | 0100-giac-1.js |
| dimText | 4919 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4931 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4936 | 25 | — | 0100-giac-1.js |
| showPreview | 4969 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4981 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4982 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4983 | 36 | — | 0100-giac-1.js |
| inchHint | 5022 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5033 | 1 | — | 0100-giac-1.js |
| symbolNote | 5036 | 20 | — | 0100-giac-1.js |
| inchNote | 5056 | 11 | — | 0100-giac-1.js |
| cutMessage | 5068 | 6 | — | 0100-giac-1.js |
| commit | 5086 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5098 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5363 | 1 | — | 0100-giac-1.js |
| keptStale | 5364 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5366 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5370 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5377 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5421 | 19 | — | 0100-giac-1.js |
| releaseKept | 5442 | 31 | kept | 0100-giac-1.js |
| keptCut | 5478 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5526 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5549 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5559 | 16 | — | 0100-giac-1.js |
| definitionMade | 5575 | 27 | — | 0100-giac-1.js |
| setInput | 5602 | 8 | — | 0100-giac-1.js |
| hasAns | 5616 | 1 | — | 0110-giac-2.js |
| ansResolved | 5617 | 13 | — | 0110-giac-2.js |
| ansAgain | 5635 | 22 | ansLater | 0110-giac-2.js |
| announce | 5680 | 7 | — | 0110-giac-2.js |
| formBoxes | 5713 | 1 | — | 0110-giac-2.js |
| cfRow | 5715 | 1 | — | 0110-giac-2.js |
| cfCol | 5716 | 1 | — | 0110-giac-2.js |
| cfOp | 5717 | 1 | — | 0110-giac-2.js |
| cfBig | 5718 | 1 | — | 0110-giac-2.js |
| cfT | 5719 | 1 | — | 0110-giac-2.js |
| cfLbl | 5720 | 1 | — | 0110-giac-2.js |
| textWidth | 5820 | 1 | — | 0110-giac-2.js |
| cfTeX | 5822 | 1 | — | 0110-giac-2.js |
| renderTeX | 5823 | 4 | — | 0110-giac-2.js |
| scanBox | 5831 | 11 | — | 0110-giac-2.js |
| boxText | 5843 | 5 | — | 0110-giac-2.js |
| isName | 5848 | 1 | — | 0110-giac-2.js |
| asUnknown | 5851 | 5 | — | 0110-giac-2.js |
| formUnknown | 5859 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5861 | 9 | — | 0110-giac-2.js |
| formVar | 5871 | 5 | — | 0110-giac-2.js |
| formValue | 5876 | 10 | — | 0110-giac-2.js |
| eqNames | 5887 | 4 | — | 0110-giac-2.js |
| countEq | 5891 | 1 | — | 0110-giac-2.js |
| formProblems | 5893 | 36 | — | 0110-giac-2.js |
| formMissing | 5930 | 9 | — | 0110-giac-2.js |
| openForm | 5940 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6063 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6125 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6149 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6199 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6203 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6238 | 7 | — | 0110-giac-2.js |
| showCellPos | 6245 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6250 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6278 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6288 | 1 | — | 0110-giac-2.js |
| buildEquations | 6289 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6323 | 2 | — | 0110-giac-2.js |
| removeEquation | 6325 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6336 | 6 | — | 0110-giac-2.js |
| eqSide | 6343 | 5 | — | 0110-giac-2.js |
| solveExpr | 6348 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6362 | 4 | — | 0110-giac-2.js |
| closeForm | 6366 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6378 | 4 | — | 0110-giac-2.js |
| focusBox | 6385 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6394 | 11 | — | 0110-giac-2.js |
| formEnter | 6408 | 17 | — | 0110-giac-2.js |
| formChanged | 6425 | 67 | — | 0110-giac-2.js |
| revealResult | 6496 | 14 | — | 0110-giac-2.js |
| formInsert | 6511 | 17 | — | 0110-giac-2.js |
| formCalculate | 6528 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6561 | 8 | — | 0110-giac-2.js |
| formRestore | 6569 | 8 | — | 0110-giac-2.js |
| formRemember | 6578 | 19 | — | 0110-giac-2.js |
| keepDraft | 6600 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6605 | 5 | — | 0110-giac-2.js |
| formStep | 6611 | 14 | — | 0110-giac-2.js |
| formClear | 6625 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6636 | 23 | — | 0110-giac-2.js |
| matrixCells | 6660 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6670 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6683 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6700 | 11 | — | 0110-giac-2.js |
| pasteValue | 6713 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6721 | 10 | — | 0110-giac-2.js |
| pastedValues | 6732 | 12 | — | 0110-giac-2.js |
| pasteText | 6746 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6752 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6819 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6828 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6857 | 27 | — | 0110-giac-2.js |
| parseBlock | 6884 | 17 | — | 0110-giac-2.js |
| formPaste | 6901 | 42 | — | 0110-giac-2.js |
| splitTop | 6945 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6956 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6999 | 8 | — | 0110-giac-2.js |
| hasX | 7013 | 1 | — | 0110-giac-2.js |
| hasVar | 7014 | 1 | — | 0110-giac-2.js |
| r6 | 7015 | 1 | — | 0110-giac-2.js |
| eqVars | 7016 | 4 | — | 0110-giac-2.js |
| formGraphable | 7020 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7040 | 11 | — | 0110-giac-2.js |
| around | 7051 | 1 | — | 0110-giac-2.js |
| pairText | 7052 | 1 | — | 0110-giac-2.js |
| formGraph | 7053 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7137 | 11 | — | 0120-giac-3.js |
| plotSystem | 7149 | 15 | — | 0120-giac-3.js |
| matrixRows | 7175 | 15 | — | 0120-giac-3.js |
| graphRoute | 7190 | 32 | — | 0120-giac-3.js |
| graphOf | 7222 | 23 | — | 0120-giac-3.js |
| graphLabel | 7246 | 2 | — | 0120-giac-3.js |
| plottable | 7253 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7262 | 1 | — | 0120-giac-3.js |
| beforeClose | 7264 | 4 | — | 0120-giac-3.js |
| selectBox | 7270 | 17 | — | 0120-giac-3.js |
| firstPart | 7289 | 5 | — | 0120-giac-3.js |
| referenceParts | 7307 | 1 | — | 0120-giac-3.js |
| referenceText | 7308 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7309 | 1 | — | 0120-giac-3.js |
| lineRefs | 7311 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7312 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7334 | 16 | — | 0120-giac-3.js |
| rowValue | 7355 | 7 | — | 0120-giac-3.js |
| insertText | 7365 | 7 | — | 0120-giac-3.js |
| wrapValue | 7372 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7386 | 7 | — | 0120-giac-3.js |
| roundHowText | 7394 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7400 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7425 | 4 | — | 0120-giac-3.js |
| halfUlp | 7430 | 5 | — | 0120-giac-3.js |
| keptValue | 7442 | 7 | — | 0120-giac-3.js |
| applyUnc | 7451 | 10 | — | 0120-giac-3.js |
| settlePM | 7465 | 1 | — | 0120-giac-3.js |
| settleUnc | 7470 | 21 | — | 0120-giac-3.js |
| pmRight | 7509 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7510 | 1 | — | 0120-giac-3.js |
| lossKind | 7511 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7526 | 1 | — | 0120-giac-3.js |
| lossFound | 7529 | 17 | — | 0120-giac-3.js |
| settleLoss | 7548 | 31 | — | 0120-giac-3.js |
| lossPreview | 7581 | 6 | — | 0120-giac-3.js |
| decParts | 7589 | 6 | — | 0120-giac-3.js |
| sigDigits | 7596 | 1 | — | 0120-giac-3.js |
| roundSig | 7598 | 12 | — | 0120-giac-3.js |
| decAgree | 7611 | 7 | — | 0120-giac-3.js |
| curPrecision | 7619 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7623 | 1 | — | 0120-giac-3.js |
| ansBack | 7639 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7658 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7661 | 1 | — | 0120-giac-3.js |
| bigTried | 7662 | 1 | — | 0120-giac-3.js |
| hpGet | 7663 | 1 | — | 0120-giac-3.js |
| selUnc | 7667 | 5 | — | 0120-giac-3.js |
| lineUsable | 7673 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7675 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7679 | 5 | — | 0120-giac-3.js |
| refApprox | 7685 | 10 | — | 0120-giac-3.js |
| refineRefs | 7699 | 30 | — | 0120-giac-3.js |
| lineAgain | 7734 | 1 | — | 0120-giac-3.js |
| bigExact | 7735 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7777 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7789 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7795 | 4 | — | 0120-giac-3.js |
| insertResult | 7800 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7838 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7847 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7849 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7855 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7856 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7864 | 1 | — | 0120-giac-3.js |
| renderHistory | 7872 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7911 | 4 | — | 0120-giac-3.js |
| drawOlder | 7915 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7930 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7934 | 12 | — | 0120-giac-3.js |
| historyItem | 7947 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8010 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8036 | 16 | — | 0120-giac-3.js |
| oneItems | 8058 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8059 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8060 | 11 | — | 0120-giac-3.js |
| oneLines | 8071 | 14 | — | 0120-giac-3.js |
| edgeFade | 8087 | 6 | — | 0120-giac-3.js |
| fadeSel | 8097 | 1 | — | 0120-giac-3.js |
| fadesIn | 8098 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8111 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8120 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8146 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8197 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8198 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8206 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8240 | 89 | — | 0120-giac-3.js |
| functionOfX | 8332 | 8 | — | 0120-giac-3.js |
| outerParens | 8341 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8360 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8419 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8429 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8439 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8452 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8456 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8468 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8480 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8483 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8503 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8509 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8510 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8517 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8544 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8564 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8677 | 39 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8723 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8912 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8977 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9009 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9029 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10141 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10153 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10176 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10179 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10183 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10200 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10204 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10205 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10217 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10228 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10290 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10329 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10447 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10489 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10496 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10497 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10510 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10511 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10512 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10518 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10544 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10552 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10618 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10660 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10669 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10678 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10687 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10697 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10711 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10727 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10732 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10744 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10745 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10746 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10748 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10751 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10758 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10770 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10771 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10773 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10782 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10785 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10796 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10797 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10814 | 8 | — | 0150-a-line-of-the.js |
| memValue | 10826 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10840 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10841 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10843 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10890 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10908 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10916 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10937 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10938 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10949 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10962 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10996 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11010 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11164 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11173 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11191 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11200 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11221 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11227 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11248 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11254 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11264 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11279 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11311 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11316 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11355 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11383 | 17 | — | 0150-a-line-of-the.js |
| panel | 11402 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11447 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11514 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11522 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11543 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11548 | 14 | — | 0160-examples.js |
| runStarter | 11562 | 6 | nextOpts | 0160-examples.js |
| useExample | 11712 | 5 | — | 0160-examples.js |
| openExamples | 11717 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11751 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11786 | 7 | — | 0170-catalogs.js |
| catName | 11830 | 1 | — | 0170-catalogs.js |
| openCatalog | 11949 | 73 | — | 0170-catalogs.js |
| catalogRow | 12022 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12055 | 11 | — | 0170-catalogs.js |
| useItem | 12066 | 5 | — | 0170-catalogs.js |
| unitText | 12108 | 5 | — | 0170-catalogs.js |
| loadSugData | 12113 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12120 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12148 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12164 | 15 | — | 0170-catalogs.js |
| unitsIn | 12181 | 14 | — | 0170-catalogs.js |
| unitNote | 12195 | 1 | — | 0170-catalogs.js |
| conversionChips | 12197 | 13 | — | 0170-catalogs.js |
| nameChips | 12212 | 40 | — | 0170-catalogs.js |
| unitCategory | 12253 | 4 | — | 0170-catalogs.js |
| showSuggest | 12257 | 11 | — | 0170-catalogs.js |
| applySuggest | 12269 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12290 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12332 | 62 | — | 0170-catalogs.js |
| argContext | 12399 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12417 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12453 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12481 | 1 | — | 0180-plot.js |
| topParts | 12483 | 12 | — | 0180-plot.js |
| topEquals | 12496 | 9 | — | 0180-plot.js |
| lineItems | 12508 | 28 | — | 0180-plot.js |
| equal2dKey | 12540 | 1 | — | 0180-plot.js |
| equal2dFor | 12541 | 9 | — | 0180-plot.js |
| plotItems | 12550 | 7 | — | 0180-plot.js |
| itemDefines | 12560 | 1 | — | 0180-plot.js |
| boxKind | 12574 | 1 | — | 0180-plot.js |
| tRange | 12576 | 1 | — | 0180-plot.js |
| sampleCurve | 12578 | 27 | — | 0180-plot.js |
| marchCells | 12607 | 48 | — | 0180-plot.js |
| gridAxis | 12655 | 1 | — | 0180-plot.js |
| computeImplicit | 12657 | 50 | — | 0180-plot.js |
| implicitWindow | 12708 | 8 | — | 0180-plot.js |
| shownExpr | 12719 | 1 | — | 0180-plot.js |
| setItems | 12720 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12760 | 1 | — | 0190-sliders.js |
| sliderLetters | 12762 | 13 | — | 0190-sliders.js |
| withSliders | 12776 | 4 | — | 0190-sliders.js |
| sliderOf | 12783 | 9 | — | 0190-sliders.js |
| sliderSet | 12792 | 5 | — | 0190-sliders.js |
| sliderNum | 12798 | 5 | — | 0190-sliders.js |
| sliderValues | 12803 | 5 | — | 0190-sliders.js |
| sliderShown | 12808 | 1 | — | 0190-sliders.js |
| sliderBox | 12811 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12937 | 22 | — | 0190-sliders.js |
| sliderGif | 12961 | 39 | — | 0190-sliders.js |
| frameWithBand | 13001 | 12 | — | 0190-sliders.js |
| closedCurve | 13015 | 6 | — | 0190-sliders.js |
| selfCrossings | 13027 | 35 | — | 0190-sliders.js |
| crossesItself | 13062 | 38 | — | 0190-sliders.js |
| overlapShare | 13103 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13139 | 1 | — | 0190-sliders.js |
| curveValue | 13140 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13154 | 23 | — | 0190-sliders.js |
| computeCurves | 13177 | 9 | — | 0190-sliders.js |
| curvesBox | 13187 | 8 | — | 0190-sliders.js |
| drawCurves | 13195 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13215 | 10 | — | 0190-sliders.js |
| openPlot | 13225 | 197 | — | 0190-sliders.js |
| openPlotWith | 13430 | 30 | — | 0190-sliders.js |
| askEngine | 13466 | 4 | — | 0190-sliders.js |
| numValue | 13474 | 4 | — | 0190-sliders.js |
| exactText | 13479 | 4 | — | 0190-sliders.js |
| applyPending | 13484 | 45 | — | 0190-sliders.js |
| compute | 13529 | 92 | — | 0190-sliders.js |
| autoView | 13621 | 50 | — | 0190-sliders.js |
| ctlRoom | 13672 | 4 | — | 0190-sliders.js |
| withoutRoom | 13677 | 5 | — | 0190-sliders.js |
| gifRoom | 13683 | 5 | — | 0190-sliders.js |
| niceStep | 13688 | 6 | — | 0190-sliders.js |
| engineNum | 13695 | 3 | — | 0190-sliders.js |
| fmt | 13699 | 7 | — | 0190-sliders.js |
| gridValues | 13708 | 8 | — | 0190-sliders.js |
| viewOk | 13717 | 4 | — | 0190-sliders.js |
| draw | 13721 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13832 | 27 | — | 0190-sliders.js |
| shortValue | 13861 | 10 | — | 0190-sliders.js |
| zoom | 13871 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13902 | 134 | — | 0190-sliders.js |
| showPoint | 14036 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14062 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14111 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14112 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14117 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14133 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14137 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14138 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14153 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14180 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14190 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14211 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14263 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14267 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14268 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14270 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14279 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14290 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14301 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14312 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14336 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14349 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14370 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14377 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14384 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14403 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14421 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14423 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14436 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14465 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14470 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14483 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14491 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14493 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14512 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14535 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14541 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14548 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14567 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14593 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14605 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14618 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14625 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14626 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14628 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14629 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14635 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14652 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14679 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14747 | 56 | — | 0230-area.js |
| syncAreaBox | 14804 | 8 | — | 0230-area.js |
| setAreaOpen | 14814 | 11 | — | 0230-area.js |
| revToggled | 14827 | 11 | — | 0230-area.js |
| revFailed | 14846 | 6 | — | 0230-area.js |
| revLit | 14852 | 1 | — | 0230-area.js |
| revTo3d | 14853 | 25 | — | 0230-area.js |
| revHint | 14880 | 13 | — | 0230-area.js |
| revReady | 14895 | 7 | — | 0230-area.js |
| buildShapes | 14906 | 27 | — | 0230-area.js |
| buildShapes2d | 14933 | 1 | — | 0230-area.js |
| drawShape2d | 14936 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14947 | 19 | — | 0230-area.js |
| areaG | 14966 | 1 | — | 0230-area.js |
| areaTyped | 14970 | 1 | — | 0230-area.js |
| areaPairChanged | 14971 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15038 | 16 | — | 0230-area.js |
| findCrossings | 15056 | 32 | — | 0230-area.js |
| niceNumber | 15090 | 14 | — | 0230-area.js |
| short | 15104 | 1 | — | 0230-area.js |
| numberPart | 15106 | 4 | — | 0230-area.js |
| splitRoots | 15111 | 8 | — | 0230-area.js |
| computeArea | 15122 | 10 | — | 0230-area.js |
| areaKey | 15133 | 4 | — | 0230-area.js |
| showAreaMode | 15137 | 7 | — | 0230-area.js |
| setAreaMode | 15144 | 11 | — | 0230-area.js |
| revealArea | 15156 | 9 | — | 0230-area.js |
| computeAreaOnly | 15166 | 72 | — | 0230-area.js |
| numberPartVec | 15238 | 1 | — | 0230-area.js |
| seriesY | 15241 | 11 | — | 0230-area.js |
| drawArea | 15252 | 88 | — | 0230-area.js |
| fmtK | 15341 | 5 | — | 0230-area.js |
| revState | 15347 | 4 | — | 0230-area.js |
| revUndoable | 15351 | 12 | — | 0230-area.js |
| revRestore | 15363 | 7 | — | 0230-area.js |
| revOpen | 15371 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15390 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15391 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15393 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15398 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15408 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15411 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15424 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15458 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15465 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15473 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15493 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15503 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15507 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15562 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15564 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15702 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15729 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15809 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15953 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15985 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15998 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16014 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16015 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16017 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16029 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16042 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16049 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16053 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16064 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16270 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16287 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16453 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16471 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16474 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16498 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16518 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16525 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16550 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16563 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16629 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16743 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16778 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16791 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16821 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16843 | 1 | — | 0260-volume.js |
| shapeTo3d | 16845 | 7 | — | 0260-volume.js |
| buildVolume3d | 16852 | 143 | — | 0260-volume.js |
| volumeAuto | 16997 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17009 | 6 | — | 0260-volume.js |
| drawSphere | 17017 | 25 | — | 0260-volume.js |
| clearVolume | 17043 | 8 | — | 0260-volume.js |
| setVolumeShade | 17053 | 15 | — | 0260-volume.js |
| solidNow | 17076 | 7 | — | 0260-volume.js |
| showSolidValues | 17083 | 17 | — | 0260-volume.js |
| solidRefresh | 17101 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17106 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17113 | 30 | — | 0260-volume.js |
| volumeSetup | 17144 | 10 | — | 0260-volume.js |
| realRegion | 17164 | 9 | — | 0260-volume.js |
| findRealRegion | 17173 | 58 | — | 0260-volume.js |
| signChanges | 17232 | 9 | — | 0260-volume.js |
| polar | 17241 | 1 | — | 0260-volume.js |
| regionExpr | 17244 | 6 | — | 0260-volume.js |
| regionNumeric | 17252 | 10 | — | 0260-volume.js |
| regionDigits | 17263 | 1 | — | 0260-volume.js |
| regionExact | 17269 | 1 | — | 0260-volume.js |
| regionIntegral | 17272 | 9 | — | 0260-volume.js |
| aboutValue | 17282 | 1 | — | 0260-volume.js |
| computeVolume | 17285 | 32 | — | 0260-volume.js |
| encOffer | 17320 | 9 | — | 0260-volume.js |
| computeSurface | 17331 | 64 | — | 0260-volume.js |
| encD | 17418 | 1 | — | 0260-volume.js |
| encGrid | 17420 | 5 | — | 0260-volume.js |
| encParts | 17426 | 22 | — | 0260-volume.js |
| encEdge | 17450 | 14 | — | 0260-volume.js |
| nearSimples | 17465 | 12 | — | 0260-volume.js |
| nearSimple | 17477 | 1 | — | 0260-volume.js |
| shiftSq | 17479 | 1 | — | 0260-volume.js |
| encValues | 17481 | 1 | — | 0260-volume.js |
| encRound | 17483 | 39 | — | 0260-volume.js |
| encRect | 17524 | 33 | — | 0260-volume.js |
| encSum | 17559 | 28 | — | 0260-volume.js |
| encNumeric | 17589 | 6 | — | 0260-volume.js |
| encText | 17596 | 12 | — | 0260-volume.js |
| encExpr | 17610 | 13 | — | 0260-volume.js |
| encIntegral | 17625 | 20 | — | 0260-volume.js |
| encRegion | 17648 | 34 | — | 0260-volume.js |
| computeEnclosed | 17683 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17773 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17774 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17788 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17805 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17807 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17906 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17978 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17995 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17995 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17997 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18004 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18019 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18027 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18033 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18067 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18077 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18089 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18173 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18179 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18197 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18270 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18272 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18281 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18306 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18337 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18403 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18423 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18436 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18447 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18448 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18454 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18504 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18505 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18511 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18535 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18544 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18575 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18582 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18585 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18592 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18610 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18614 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18637 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18644 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18649 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18650 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18833 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18846 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18896 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18904 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18920 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18954 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18972 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18973 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18980 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18986 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18998 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19003 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19018 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19037 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19058 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19108 | 10 | — | 0290-3d-plot-1.js |
| labText | 19119 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19122 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19123 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19134 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19149 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19154 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19173 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19188 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19217 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19219 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19221 | 1 | — | 0290-3d-plot-1.js |
| digits | 19223 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19233 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19237 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19244 | 29 | — | 0290-3d-plot-1.js |
| digText | 19274 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19283 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19285 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19287 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19291 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19303 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19383 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19392 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19408 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19415 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19584 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19611 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19640 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19661 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19673 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19686 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19699 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19759 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19762 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19791 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19869 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19900 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19942 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19988 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19995 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20001 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20010 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20015 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20021 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20022 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20023 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20027 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20028 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20029 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20037 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20089 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20113 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20170 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20200 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20231 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20255 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20262 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20317 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20324 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20535 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20554 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20597 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20600 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20601 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20603 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20607 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20613 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20728 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20776 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20796 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20931 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20944 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21001 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21122 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21287 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21330 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21530 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21551 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21553 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21564 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21583 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21614 | 1 | — | 0310-3d-plot-3.js |
| pp | 21616 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21619 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21626 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21636 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21643 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21681 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21721 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21729 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21736 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21766 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21768 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21775 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21792 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21806 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21881 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21996 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22066 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22095 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22148 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22173 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22232 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22244 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22496 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22500 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23283 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23296 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23317 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23348 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23568 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23569 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23571 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23580 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23581 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23583 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23586 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23587 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23593 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23604 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23605 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23618 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23651 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23663 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23683 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23706 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23730 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23751 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23766 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23786 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23811 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23821 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23844 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23873 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24397 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24403 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24405 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24424 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24482 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24486 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24492 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24500 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24512 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24714 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24717 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24720 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24721 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24722 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24748 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24755 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24767 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24776 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24796 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24819 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24825 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24829 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24848 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24886 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24930 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24964 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24966 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24967 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24973 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24975 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24987 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25000 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25012 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25023 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25042 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25055 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25077 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25084 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25096 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25101 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25146 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25174 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25189 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25226 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25294 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25505 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25530 | 14 | — | 0380-user-definitions.js |
| noteNames | 25545 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25561 | 26 | — | 0380-user-definitions.js |
| renameDef | 25591 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25600 | 1 | — | 0380-user-definitions.js |
| openDefs | 25601 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25748 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25756 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25775 | 9 | — | 0390-exchange-rates.js |
| openRates | 25784 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25818 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25828 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25829 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25838 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25849 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25859 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25903 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25924 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25936 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25949 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25962 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25963 | 28 | — | 0400-history-search-selection.js |
| selKey | 25996 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25997 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26021 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26046 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26054 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26082 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26090 | 12 | — | 0400-history-search-selection.js |
| selMore | 26102 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26175 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26180 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26192 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26193 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26209 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26218 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26243 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26268 | 12 | — | 0410-memory-keys.js |
| showMemory | 26280 | 6 | — | 0410-memory-keys.js |
| memOp | 26292 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26309 | 3 | — | 0410-memory-keys.js |
| memAdd | 26312 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26362 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26379 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26389 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26395 | 5 | — | 0420-what-is-new.js |
| closeNews | 26402 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26403 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26448 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26471 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26472 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26475 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26486 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26488 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26517 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26527 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26532 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26541 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26591 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26593 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26609 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26618 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26627 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26645 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26667 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26685 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26694 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26711 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26714 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26720 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26729 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26739 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26750 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26773 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26794 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26795 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26809 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26815 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26821 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26836 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26940 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26947 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26975 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26981 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26990 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26997 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27006 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27011 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27016 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27017 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27018 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27027 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27032 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27043 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27050 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27074 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27077 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27094 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27125 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27132 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27135 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27138 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27142 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27153 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27172 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27390 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27408 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27410 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27418 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27421 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27430 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27437 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27444 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27472 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27473 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27477 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27489 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27503 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27565 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27598 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27687 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27700 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27733 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27796 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27798 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27834 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27841 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27843 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27844 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27846 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27846 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27847 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27849 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27851 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27852 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27855 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27859 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27859 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27861 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27862 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27863 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27865 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27867 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27880 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27886 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27889 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27890 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27894 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27955 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27965 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27975 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28078 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28153 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28203 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28276 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28316 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28321 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28327 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28385 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28392 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28394 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28414 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28415 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28416 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28418 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28421 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28422 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28468 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28483 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28487 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28493 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28499 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28545 | 1 | — | 0450-conversion.js |
| fuelFrom | 28546 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28549 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28568 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28570 | 5 | — | 0460-statistics-1.js |
| statNum | 28576 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28591 | 5 | — | 0460-statistics-1.js |
| statVal | 28600 | 4 | — | 0460-statistics-1.js |
| statPlain | 28612 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28623 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28635 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28647 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28660 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28667 | 4 | — | 0460-statistics-1.js |
| statMedian | 28677 | 1 | — | 0460-statistics-1.js |
| statSum | 28681 | 5 | — | 0460-statistics-1.js |
| statOne | 28687 | 17 | — | 0460-statistics-1.js |
| allSame | 28707 | 1 | — | 0460-statistics-1.js |
| statLine | 28710 | 17 | — | 0460-statistics-1.js |
| statR2 | 28729 | 10 | — | 0460-statistics-1.js |
| statModels | 28740 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28859 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28869 | 14 | — | 0460-statistics-1.js |
| slipKey | 28911 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28913 | 155 | — | 0460-statistics-1.js |
| importDecode | 29083 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29100 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29121 | 7 | — | 0460-statistics-1.js |
| importParse | 29129 | 33 | — | 0460-statistics-1.js |
| importFailText | 29162 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29173 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29188 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29263 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29287 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29293 | 2 | — | 0460-statistics-1.js |
| noteWord | 29297 | 1 | — | 0460-statistics-1.js |
| noteUses | 29299 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29313 | 665 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29983 | 9 | — | 0460-statistics-1.js |
| DISTS | 29993 | 7 | — | 0460-statistics-1.js |
| distCheck | 30002 | 7 | — | 0460-statistics-1.js |
| distPdf | 30010 | 14 | — | 0460-statistics-1.js |
| distMoments | 30045 | 7 | — | 0470-statistics-2.js |
| distRange | 30052 | 8 | — | 0470-statistics-2.js |
| distExpr | 30066 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30083 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30126 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30154 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30170 | 8 | — | 0470-statistics-2.js |
| tickNum | 30178 | 1 | — | 0470-statistics-2.js |
| binStep | 30182 | 10 | — | 0470-statistics-2.js |
| statPoly | 30193 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30214 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30216 | 1 | — | 0470-statistics-2.js |
| statsNow | 30222 | 1 | — | 0470-statistics-2.js |
| statsWith | 30229 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30241 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30264 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30278 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31015 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31380 | 1 | — | 0480-tools-1.js |
| toolMatches | 31381 | 6 | — | 0480-tools-1.js |
| toolTexts | 31392 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31405 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31414 | 4 | — | 0480-tools-1.js |
| toolMoment | 31423 | 1 | — | 0480-tools-1.js |
| toolCopy | 31424 | 1 | — | 0480-tools-1.js |
| toolKeep | 31425 | 1 | — | 0480-tools-1.js |
| toolMemo | 31427 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31428 | 1 | — | 0480-tools-1.js |
| itApi | 31429 | 8 | — | 0480-tools-1.js |
| loadCAD | 31438 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31444 | 4 | — | 0480-tools-1.js |
| cadApi | 31448 | 12 | — | 0480-tools-1.js |
| openCAD | 31460 | 4 | — | 0480-tools-1.js |
| pickCad | 31466 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31491 | 8 | — | 0480-tools-1.js |
| cadArrived | 31499 | 26 | — | 0480-tools-1.js |
| loadAR | 31526 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31529 | 4 | — | 0480-tools-1.js |
| arApi | 31535 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31542 | 3 | — | 0480-tools-1.js |
| loadTech | 31548 | 4 | — | 0480-tools-1.js |
| jsonOf | 31552 | 1 | — | 0480-tools-1.js |
| techApi | 31553 | 23 | — | 0480-tools-1.js |
| openTech | 31576 | 3 | — | 0480-tools-1.js |
| addToolLine | 31581 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31594 | 1 | — | 0480-tools-1.js |
| itKindOf | 31599 | 15 | — | 0480-tools-1.js |
| itWork | 31614 | 4 | — | 0480-tools-1.js |
| itPreview | 31619 | 8 | — | 0480-tools-1.js |
| itCommit | 31628 | 8 | — | 0480-tools-1.js |
| updateItBand | 31639 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31655 | 3 | — | 0480-tools-1.js |
| useTool | 31658 | 11 | — | 0480-tools-1.js |
| toolRow | 31669 | 5 | — | 0480-tools-1.js |
| openTools | 31674 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31740 | 2 | — | 0480-tools-1.js |
| PV | 31743 | 23 | — | 0480-tools-1.js |
| PHYS | 31768 | 144 | — | 0480-tools-1.js |
| sigDigits | 31913 | 8 | — | 0480-tools-1.js |
| sigRound | 31923 | 13 | — | 0480-tools-1.js |
| unitShow | 31937 | 1 | — | 0480-tools-1.js |
| supNum | 31938 | 1 | — | 0480-tools-1.js |
| unitDim | 31941 | 8 | — | 0480-tools-1.js |
| physValue | 31951 | 11 | — | 0480-tools-1.js |
| physParse | 31963 | 6 | — | 0480-tools-1.js |
| physSolve | 31970 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32010 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32211 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32212 | 1 | — | 0480-tools-1.js |
| prRng | 32215 | 5 | — | 0480-tools-1.js |
| prGcd | 32220 | 1 | — | 0480-tools-1.js |
| prQ | 32221 | 1 | — | 0480-tools-1.js |
| prQtext | 32222 | 1 | — | 0480-tools-1.js |
| prPoly | 32225 | 9 | — | 0480-tools-1.js |
| prMake | 32235 | 75 | — | 0480-tools-1.js |
| prSteps | 32311 | 1 | — | 0480-tools-1.js |
| prAsk | 32312 | 6 | — | 0480-tools-1.js |
| prAnswer | 32319 | 8 | — | 0480-tools-1.js |
| prParts | 32328 | 7 | — | 0480-tools-1.js |
| prJudge | 32336 | 23 | — | 0480-tools-1.js |
| prHint | 32360 | 11 | — | 0480-tools-1.js |
| prRedo | 32371 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32372 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32373 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32377 | 2 | — | 0480-tools-1.js |
| prIsIT | 32379 | 1 | — | 0480-tools-1.js |
| prSub | 32380 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32381 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32382 | 76 | — | 0480-tools-1.js |
| prAskIT | 32458 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32484 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32496 | 18 | — | 0480-tools-1.js |
| prHintIT | 32515 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32543 | 32 | — | 0480-tools-1.js |
| itGoName | 32691 | 6 | — | 0490-tools-2.js |
| itGo | 32697 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32702 | 23 | — | 0490-tools-2.js |
| openITIndex | 32725 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32739 | 13 | — | 0490-tools-2.js |
| prPrint | 32752 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32762 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32872 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32956 | 1 | — | 0490-tools-2.js |
| cardOf | 32965 | 1 | — | 0490-tools-2.js |
| levelName | 32966 | 1 | — | 0490-tools-2.js |
| openLearn | 32967 | 30 | — | 0490-tools-2.js |
| cardGraph | 32998 | 34 | — | 0490-tools-2.js |
| cardExample | 33035 | 18 | — | 0490-tools-2.js |
| cardSection | 33053 | 1 | — | 0490-tools-2.js |
| symLearned | 33070 | 1 | — | 0490-tools-2.js |
| symDictInto | 33071 | 26 | — | 0490-tools-2.js |
| symExample | 33099 | 5 | — | 0490-tools-2.js |
| symSlider | 33105 | 25 | — | 0490-tools-2.js |
| openSymCard | 33131 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33158 | 33 | — | 0490-tools-2.js |
| openCard | 33192 | 34 | — | 0490-tools-2.js |
| autoArgs | 33227 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33237 | 27 | — | 0490-tools-2.js |
| keyWhere | 33268 | 8 | — | 0490-tools-2.js |
| howShown | 33276 | 1 | — | 0490-tools-2.js |
| howGo | 33277 | 1 | — | 0490-tools-2.js |
| howRow | 33278 | 9 | — | 0490-tools-2.js |
| cardForLine | 33288 | 24 | — | 0490-tools-2.js |
| cardKeys | 33313 | 1 | — | 0490-tools-2.js |
| cardHow | 33318 | 7 | — | 0490-tools-2.js |
| lsE | 33326 | 1 | — | 0490-tools-2.js |
| lsS | 33327 | 1 | — | 0490-tools-2.js |
| lessonFill | 33338 | 10 | — | 0490-tools-2.js |
| prHow | 33349 | 1 | — | 0490-tools-2.js |
| unitSheet | 33352 | 10 | — | 0490-tools-2.js |
| newestLine | 33365 | 1 | — | 0490-tools-2.js |
| openToolId | 33366 | 1 | — | 0490-tools-2.js |
| open3dTry | 33367 | 7 | — | 0490-tools-2.js |
| needLine | 33374 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33375 | 36 | — | 0490-tools-2.js |
| openAppCard | 33411 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33430 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33435 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33443 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33455 | 8 | — | 0500-lists.js |
| openLists | 33463 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33473 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33532 | 2 | — | 0510-result-actions.js |
| copyActs | 33534 | 1 | — | 0510-result-actions.js |
| valueSheet | 33535 | 6 | — | 0510-result-actions.js |
| resultSheet | 33543 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33557 | 7 | — | 0510-result-actions.js |
| keepResult | 33569 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33736 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33938 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33975 | 10 | — | 0520-settings.js |
| fitBar | 33991 | 8 | — | 0520-settings.js |
| fitEntry | 34009 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34025 | 10 | — | 0520-settings.js |
| precisionSheet | 34036 | 14 | — | 0520-settings.js |
| cycle | 34050 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34076 | 5 | — | 0530-about.js |
| shareApp | 34082 | 6 | — | 0530-about.js |
| sendFeedback | 34090 | 9 | — | 0530-about.js |
| openAbout | 34099 | 51 | — | 0530-about.js |
| loadLicenses | 34151 | 10 | — | 0530-about.js |
| openLicenses | 34161 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34191 | 1 | — | 0540-pro.js |
| proPrompt | 34197 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34234 | 5 | — | 0540-pro.js |
| openTerms | 34242 | 1 | — | 0540-pro.js |
| cautionLine | 34248 | 4 | — | 0540-pro.js |
| joinSentences | 34253 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34258 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34270 | 1 | — | 0540-pro.js |
| PRO_LINE | 34272 | 24 | — | 0540-pro.js |
| PRO_INFO | 34297 | 32 | — | 0540-pro.js |
| proFeatures | 34333 | 7 | — | 0540-pro.js |
| proIco | 34363 | 6 | — | 0540-pro.js |
| freeFeatures | 34370 | 6 | — | 0540-pro.js |
| openPro | 34376 | 7 | — | 0540-pro.js |
| proStrip | 34387 | 18 | — | 0540-pro.js |
| fillPro | 34405 | 78 | — | 0540-pro.js |
| buyPro | 34483 | 4 | — | 0540-pro.js |
| restorePro | 34487 | 5 | — | 0540-pro.js |
| proChanged | 34493 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34509 | 30 | — | 0550-export.js |
| plainNumber | 34544 | 4 | — | 0550-export.js |
| clearHistImport | 34556 | 4 | histImport | 0550-export.js |
| importHistory | 34560 | 6 | histImport | 0550-export.js |
| csvContext | 34581 | 6 | — | 0550-export.js |
| readContext | 34587 | 13 | — | 0550-export.js |
| mapSnapshot | 34600 | 1 | — | 0550-export.js |
| fitFormOk | 34605 | 1 | — | 0550-export.js |
| histArith | 34611 | 28 | — | 0550-export.js |
| histValueOk | 34639 | 1 | — | 0550-export.js |
| histDec | 34647 | 1 | — | 0550-export.js |
| histKindCell | 34655 | 1 | — | 0550-export.js |
| histValueCell | 34662 | 1 | — | 0550-export.js |
| histSolFits | 34665 | 9 | — | 0550-export.js |
| histValueFits | 34677 | 21 | — | 0550-export.js |
| histToolFromFile | 34702 | 15 | — | 0550-export.js |
| histKeyExpr | 34718 | 1 | — | 0550-export.js |
| histFromComma | 34720 | 7 | — | 0550-export.js |
| histFromFile | 34731 | 6 | — | 0550-export.js |
| histExprFromFile | 34740 | 4 | — | 0550-export.js |
| histMinute | 34746 | 1 | — | 0550-export.js |
| histFileSame | 34759 | 23 | — | 0550-export.js |
| histAnswerKey | 34785 | 6 | — | 0550-export.js |
| histSameLine | 34794 | 2 | — | 0550-export.js |
| renumberRead | 34800 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34815 | 6 | — | 0550-export.js |
| parseHistoryFile | 34822 | 91 | — | 0550-export.js |
| histCsvKey | 34938 | 1 | — | 0550-export.js |
| readHistoryFile | 34947 | 85 | histPinned | 0550-export.js |
| historyFileText | 35036 | 1 | — | 0550-export.js |
| exportHistory | 35039 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35070 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35075 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35083 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35093 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35099 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35108 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35126 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35156 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35179 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35186 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35221 | 7 | — | 0570-back-pause.js |
| resetKeys | 35232 | 5 | — | 0570-back-pause.js |
| resetSheet | 35237 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35262 | 12 | — | 0570-back-pause.js |
| undoReady | 35276 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35280 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35282 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35285 | 6 | — | 0570-back-pause.js |
| resetAll | 35291 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35321 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35330 | 23 | — | 0570-back-pause.js |
| defsOf | 35353 | 1 | — | 0570-back-pause.js |
| namesGone | 35355 | 10 | — | 0570-back-pause.js |
| putBackLater | 35367 | 7 | — | 0570-back-pause.js |
| resetUndo | 35374 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35435 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35444 | 4 | — | 0570-back-pause.js |
| plainObj | 35448 | 1 | — | 0570-back-pause.js |
| keptInner | 35450 | 1 | — | 0570-back-pause.js |
| nameOk | 35452 | 1 | — | 0570-back-pause.js |
| textOk | 35453 | 1 | — | 0570-back-pause.js |
| defVarOk | 35454 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35455 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35458 | 2 | — | 0570-back-pause.js |
| backupValue | 35461 | 53 | — | 0570-back-pause.js |
| backupCheck | 35517 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35566 | 4 | — | 0570-back-pause.js |
| utf8Size | 35591 | 10 | — | 0570-back-pause.js |
| megabytes | 35601 | 1 | — | 0570-back-pause.js |
| groupedInt | 35602 | 1 | — | 0570-back-pause.js |
| backupOver | 35604 | 35 | — | 0570-back-pause.js |
| backupData | 35640 | 23 | — | 0570-back-pause.js |
| backupExport | 35663 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35700 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35714 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35732 | 13 | — | 0570-back-pause.js |
| backupArrived | 35746 | 7 | — | 0570-back-pause.js |
| backupSheet | 35754 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35784 | 1 | — | 0570-back-pause.js |
| defineEach | 35786 | 12 | — | 0570-back-pause.js |
| backupApply | 35798 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35847 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35848 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35881 | 3 | — | 0580-boot.js |
| activeSkin | 35884 | 1 | — | 0580-boot.js |
| skinFace | 35886 | 6 | — | 0580-boot.js |
| openSettingAt | 35893 | 8 | — | 0580-boot.js |
| openThemes | 35902 | 5 | — | 0580-boot.js |
| closeSkinTip | 35912 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35913 | 21 | skinTip | 0580-boot.js |
| tellBars | 35937 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35947 | 7 | — | 0580-boot.js |
| addKeyHint | 35955 | 4 | — | 0580-boot.js |
| syncKeyHints | 35959 | 6 | — | 0580-boot.js |
| fitKeyHints | 35967 | 13 | — | 0580-boot.js |
| applyTheme | 35981 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36012 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36036 | 20 | — | 0580-boot.js |
| chooseLanguage | 36059 | 5 | — | 0580-boot.js |
| langAutoLabel | 36065 | 5 | — | 0580-boot.js |
| langAutoNote | 36070 | 1 | — | 0580-boot.js |
| setLanguage | 36071 | 25 | — | 0580-boot.js |
| boot | 36120 | 28 | — | 0580-boot.js |
| startupMark | 36153 | 8 | — | 0580-boot.js |
| startEngine | 36161 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
