# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,223、ページの関数の一番上の関数 1,584、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22505 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30283 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29318 | 665 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23878 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22249 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5098 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27177 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25299 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16069 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33741 | 202 | settings | 0520-settings.js |
| openPlot | 13230 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21335 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24517 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32015 | 193 | tools | 0480-tools-1.js |
| openWhole | 8724 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18655 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20329 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19420 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16292 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21127 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31020 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28918 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11014 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25606 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31773 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16857 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15814 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15569 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13907 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20801 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11176 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1533 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2524 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27410 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1405 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10464 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1540 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2030 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2265 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25779 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7871 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2489 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25907 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29191 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1537 | 46 | 2 | keepLine, releaseKept |
| histSel | 1513 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1542 | 7 | 2 | liveCell, liveCellOff |
| page | 1824 | 7 | 2 | setPage, settingsChanged |
| sugData | 12087 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35851 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1513 | 4 | 2 | closeNews, showNews |
| memory | 1515 | 4 | 2 | memAdd, memOp |
| fromBand | 1543 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 494 | 3 | 2 | ansAgain, ansBack |
| committing | 5075 | 3 | 2 | commit, commitWork |
| stopping | 5075 | 3 | 2 | commit, commitWork |
| skinTip | 35916 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1513 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1542 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1613 | 2 | 2 | autoFold, foldKeys |
| refitT | 650 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 731 | 1 | 2 | openSettings, saveSettings |
| livePending | 1541 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5075 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11547 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12087 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34558 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26622 | 4 | 1 | digitsMark |
| histReveal | 1546 | 3 | 1 | revealHistLine |
| pinch | 1673 | 3 | 1 | bindPinch |
| engineName | 34071 | 3 | 1 | startEngine |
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
| detailRows | 8677 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8724 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8913 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8978 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9010 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9030 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10142 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10154 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10177 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10180 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10184 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10201 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10205 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10206 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10218 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10229 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10291 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10330 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10448 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10490 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10497 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10498 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10511 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10512 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10513 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10519 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10545 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10553 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10619 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10661 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10670 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10679 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10688 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10698 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10712 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10728 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10733 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10745 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10746 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10747 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10749 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10752 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10759 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10771 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10772 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10774 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10783 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10786 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10797 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10798 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10815 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10830 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10844 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10845 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10847 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10894 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10912 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10920 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10941 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10942 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10953 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10966 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11000 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11014 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11168 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11177 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11195 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11204 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11225 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11231 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11252 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11258 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11268 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11283 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11315 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11320 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11359 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11388 | 17 | — | 0150-a-line-of-the.js |
| panel | 11407 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11452 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11519 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11527 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11548 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11553 | 14 | — | 0160-examples.js |
| runStarter | 11567 | 6 | nextOpts | 0160-examples.js |
| useExample | 11717 | 5 | — | 0160-examples.js |
| openExamples | 11722 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11756 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11791 | 7 | — | 0170-catalogs.js |
| catName | 11835 | 1 | — | 0170-catalogs.js |
| openCatalog | 11954 | 73 | — | 0170-catalogs.js |
| catalogRow | 12027 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12060 | 11 | — | 0170-catalogs.js |
| useItem | 12071 | 5 | — | 0170-catalogs.js |
| unitText | 12113 | 5 | — | 0170-catalogs.js |
| loadSugData | 12118 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12125 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12153 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12169 | 15 | — | 0170-catalogs.js |
| unitsIn | 12186 | 14 | — | 0170-catalogs.js |
| unitNote | 12200 | 1 | — | 0170-catalogs.js |
| conversionChips | 12202 | 13 | — | 0170-catalogs.js |
| nameChips | 12217 | 40 | — | 0170-catalogs.js |
| unitCategory | 12258 | 4 | — | 0170-catalogs.js |
| showSuggest | 12262 | 11 | — | 0170-catalogs.js |
| applySuggest | 12274 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12295 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12337 | 62 | — | 0170-catalogs.js |
| argContext | 12404 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12422 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12458 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12486 | 1 | — | 0180-plot.js |
| topParts | 12488 | 12 | — | 0180-plot.js |
| topEquals | 12501 | 9 | — | 0180-plot.js |
| lineItems | 12513 | 28 | — | 0180-plot.js |
| equal2dKey | 12545 | 1 | — | 0180-plot.js |
| equal2dFor | 12546 | 9 | — | 0180-plot.js |
| plotItems | 12555 | 7 | — | 0180-plot.js |
| itemDefines | 12565 | 1 | — | 0180-plot.js |
| boxKind | 12579 | 1 | — | 0180-plot.js |
| tRange | 12581 | 1 | — | 0180-plot.js |
| sampleCurve | 12583 | 27 | — | 0180-plot.js |
| marchCells | 12612 | 48 | — | 0180-plot.js |
| gridAxis | 12660 | 1 | — | 0180-plot.js |
| computeImplicit | 12662 | 50 | — | 0180-plot.js |
| implicitWindow | 12713 | 8 | — | 0180-plot.js |
| shownExpr | 12724 | 1 | — | 0180-plot.js |
| setItems | 12725 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12765 | 1 | — | 0190-sliders.js |
| sliderLetters | 12767 | 13 | — | 0190-sliders.js |
| withSliders | 12781 | 4 | — | 0190-sliders.js |
| sliderOf | 12788 | 9 | — | 0190-sliders.js |
| sliderSet | 12797 | 5 | — | 0190-sliders.js |
| sliderNum | 12803 | 5 | — | 0190-sliders.js |
| sliderValues | 12808 | 5 | — | 0190-sliders.js |
| sliderShown | 12813 | 1 | — | 0190-sliders.js |
| sliderBox | 12816 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12942 | 22 | — | 0190-sliders.js |
| sliderGif | 12966 | 39 | — | 0190-sliders.js |
| frameWithBand | 13006 | 12 | — | 0190-sliders.js |
| closedCurve | 13020 | 6 | — | 0190-sliders.js |
| selfCrossings | 13032 | 35 | — | 0190-sliders.js |
| crossesItself | 13067 | 38 | — | 0190-sliders.js |
| overlapShare | 13108 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13144 | 1 | — | 0190-sliders.js |
| curveValue | 13145 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13159 | 23 | — | 0190-sliders.js |
| computeCurves | 13182 | 9 | — | 0190-sliders.js |
| curvesBox | 13192 | 8 | — | 0190-sliders.js |
| drawCurves | 13200 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13220 | 10 | — | 0190-sliders.js |
| openPlot | 13230 | 197 | — | 0190-sliders.js |
| openPlotWith | 13435 | 30 | — | 0190-sliders.js |
| askEngine | 13471 | 4 | — | 0190-sliders.js |
| numValue | 13479 | 4 | — | 0190-sliders.js |
| exactText | 13484 | 4 | — | 0190-sliders.js |
| applyPending | 13489 | 45 | — | 0190-sliders.js |
| compute | 13534 | 92 | — | 0190-sliders.js |
| autoView | 13626 | 50 | — | 0190-sliders.js |
| ctlRoom | 13677 | 4 | — | 0190-sliders.js |
| withoutRoom | 13682 | 5 | — | 0190-sliders.js |
| gifRoom | 13688 | 5 | — | 0190-sliders.js |
| niceStep | 13693 | 6 | — | 0190-sliders.js |
| engineNum | 13700 | 3 | — | 0190-sliders.js |
| fmt | 13704 | 7 | — | 0190-sliders.js |
| gridValues | 13713 | 8 | — | 0190-sliders.js |
| viewOk | 13722 | 4 | — | 0190-sliders.js |
| draw | 13726 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13837 | 27 | — | 0190-sliders.js |
| shortValue | 13866 | 10 | — | 0190-sliders.js |
| zoom | 13876 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13907 | 134 | — | 0190-sliders.js |
| showPoint | 14041 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14067 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14116 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14117 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14122 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14138 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14142 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14143 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14158 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14185 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14195 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14216 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14268 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14272 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14273 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14275 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14284 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14295 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14306 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14317 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14341 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14354 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14375 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14382 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14389 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14408 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14426 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14428 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14441 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14468 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14470 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14475 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14488 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14496 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14498 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14517 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14540 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14546 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14553 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14572 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14598 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14610 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14623 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14630 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14631 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14633 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14634 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14640 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14657 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14684 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14752 | 56 | — | 0230-area.js |
| syncAreaBox | 14809 | 8 | — | 0230-area.js |
| setAreaOpen | 14819 | 11 | — | 0230-area.js |
| revToggled | 14832 | 11 | — | 0230-area.js |
| revFailed | 14851 | 6 | — | 0230-area.js |
| revLit | 14857 | 1 | — | 0230-area.js |
| revTo3d | 14858 | 25 | — | 0230-area.js |
| revHint | 14885 | 13 | — | 0230-area.js |
| revReady | 14900 | 7 | — | 0230-area.js |
| buildShapes | 14911 | 27 | — | 0230-area.js |
| buildShapes2d | 14938 | 1 | — | 0230-area.js |
| drawShape2d | 14941 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14952 | 19 | — | 0230-area.js |
| areaG | 14971 | 1 | — | 0230-area.js |
| areaTyped | 14975 | 1 | — | 0230-area.js |
| areaPairChanged | 14976 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15043 | 16 | — | 0230-area.js |
| findCrossings | 15061 | 32 | — | 0230-area.js |
| niceNumber | 15095 | 14 | — | 0230-area.js |
| short | 15109 | 1 | — | 0230-area.js |
| numberPart | 15111 | 4 | — | 0230-area.js |
| splitRoots | 15116 | 8 | — | 0230-area.js |
| computeArea | 15127 | 10 | — | 0230-area.js |
| areaKey | 15138 | 4 | — | 0230-area.js |
| showAreaMode | 15142 | 7 | — | 0230-area.js |
| setAreaMode | 15149 | 11 | — | 0230-area.js |
| revealArea | 15161 | 9 | — | 0230-area.js |
| computeAreaOnly | 15171 | 72 | — | 0230-area.js |
| numberPartVec | 15243 | 1 | — | 0230-area.js |
| seriesY | 15246 | 11 | — | 0230-area.js |
| drawArea | 15257 | 88 | — | 0230-area.js |
| fmtK | 15346 | 5 | — | 0230-area.js |
| revState | 15352 | 4 | — | 0230-area.js |
| revUndoable | 15356 | 12 | — | 0230-area.js |
| revRestore | 15368 | 7 | — | 0230-area.js |
| revOpen | 15376 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15395 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15396 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15398 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15403 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15413 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15416 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15429 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15463 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15470 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15478 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15498 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15508 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15512 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15567 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15569 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15707 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15734 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15814 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15958 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15990 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16003 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16019 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16020 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16022 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16034 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16047 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16054 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16058 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16069 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16275 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16292 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16458 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16476 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16479 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16503 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16523 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16530 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16555 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16568 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16634 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16748 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16783 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16796 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16826 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16848 | 1 | — | 0260-volume.js |
| shapeTo3d | 16850 | 7 | — | 0260-volume.js |
| buildVolume3d | 16857 | 143 | — | 0260-volume.js |
| volumeAuto | 17002 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17014 | 6 | — | 0260-volume.js |
| drawSphere | 17022 | 25 | — | 0260-volume.js |
| clearVolume | 17048 | 8 | — | 0260-volume.js |
| setVolumeShade | 17058 | 15 | — | 0260-volume.js |
| solidNow | 17081 | 7 | — | 0260-volume.js |
| showSolidValues | 17088 | 17 | — | 0260-volume.js |
| solidRefresh | 17106 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17111 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17118 | 30 | — | 0260-volume.js |
| volumeSetup | 17149 | 10 | — | 0260-volume.js |
| realRegion | 17169 | 9 | — | 0260-volume.js |
| findRealRegion | 17178 | 58 | — | 0260-volume.js |
| signChanges | 17237 | 9 | — | 0260-volume.js |
| polar | 17246 | 1 | — | 0260-volume.js |
| regionExpr | 17249 | 6 | — | 0260-volume.js |
| regionNumeric | 17257 | 10 | — | 0260-volume.js |
| regionDigits | 17268 | 1 | — | 0260-volume.js |
| regionExact | 17274 | 1 | — | 0260-volume.js |
| regionIntegral | 17277 | 9 | — | 0260-volume.js |
| aboutValue | 17287 | 1 | — | 0260-volume.js |
| computeVolume | 17290 | 32 | — | 0260-volume.js |
| encOffer | 17325 | 9 | — | 0260-volume.js |
| computeSurface | 17336 | 64 | — | 0260-volume.js |
| encD | 17423 | 1 | — | 0260-volume.js |
| encGrid | 17425 | 5 | — | 0260-volume.js |
| encParts | 17431 | 22 | — | 0260-volume.js |
| encEdge | 17455 | 14 | — | 0260-volume.js |
| nearSimples | 17470 | 12 | — | 0260-volume.js |
| nearSimple | 17482 | 1 | — | 0260-volume.js |
| shiftSq | 17484 | 1 | — | 0260-volume.js |
| encValues | 17486 | 1 | — | 0260-volume.js |
| encRound | 17488 | 39 | — | 0260-volume.js |
| encRect | 17529 | 33 | — | 0260-volume.js |
| encSum | 17564 | 28 | — | 0260-volume.js |
| encNumeric | 17594 | 6 | — | 0260-volume.js |
| encText | 17601 | 12 | — | 0260-volume.js |
| encExpr | 17615 | 13 | — | 0260-volume.js |
| encIntegral | 17630 | 20 | — | 0260-volume.js |
| encRegion | 17653 | 34 | — | 0260-volume.js |
| computeEnclosed | 17688 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17778 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17779 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17793 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17810 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17812 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17911 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17983 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18000 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18000 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18002 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18009 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18024 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18032 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18038 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18072 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18082 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18094 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18178 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18184 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18202 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18275 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18277 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18286 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18311 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18342 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18408 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18428 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18441 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18452 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18453 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18459 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18509 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18510 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18516 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18540 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18549 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18580 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18587 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18590 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18597 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18615 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18619 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18642 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18649 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18654 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18655 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18838 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18851 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18901 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18909 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18925 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18959 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18977 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18978 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18985 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18991 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19003 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19008 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19023 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19042 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19063 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19113 | 10 | — | 0290-3d-plot-1.js |
| labText | 19124 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19127 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19128 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19139 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19154 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19159 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19178 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19193 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19222 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19224 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19226 | 1 | — | 0290-3d-plot-1.js |
| digits | 19228 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19238 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19242 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19249 | 29 | — | 0290-3d-plot-1.js |
| digText | 19279 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19288 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19290 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19292 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19296 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19308 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19388 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19397 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19413 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19420 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19589 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19616 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19645 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19666 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19678 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19691 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19704 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19764 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19767 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19796 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19874 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19905 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19947 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19993 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20000 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20006 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20015 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20020 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20026 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20027 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20028 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20032 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20033 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20034 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20042 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20094 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20118 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20175 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20205 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20236 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20260 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20267 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20322 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20329 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20540 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20559 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20602 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20605 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20606 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20608 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20612 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20618 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20733 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20781 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20801 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20936 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20949 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21006 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21127 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21292 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21335 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21535 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21556 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21558 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21569 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21588 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21619 | 1 | — | 0310-3d-plot-3.js |
| pp | 21621 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21624 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21631 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21641 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21648 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21686 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21726 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21734 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21741 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21771 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21773 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21780 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21797 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21811 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21886 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22001 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22071 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22100 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22153 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22178 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22237 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22249 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22501 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22505 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23288 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23301 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23322 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23353 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23573 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23574 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23576 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23585 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23586 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23588 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23591 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23592 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23598 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23609 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23610 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23623 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23656 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23668 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23688 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23711 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23735 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23756 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23771 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23791 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23816 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23826 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23849 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23878 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24402 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24408 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24410 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24429 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24487 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24491 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24497 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24505 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24517 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24719 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24722 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24725 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24726 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24727 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24753 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24760 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24772 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24781 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24801 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24824 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24830 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24834 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24853 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24891 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24935 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24969 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24971 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24972 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24978 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24980 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24992 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25005 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25017 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25028 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25047 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25060 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25082 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25089 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25101 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25106 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25151 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25179 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25194 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25231 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25299 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25510 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25535 | 14 | — | 0380-user-definitions.js |
| noteNames | 25550 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25566 | 26 | — | 0380-user-definitions.js |
| renameDef | 25596 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25605 | 1 | — | 0380-user-definitions.js |
| openDefs | 25606 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25753 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25761 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25780 | 9 | — | 0390-exchange-rates.js |
| openRates | 25789 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25823 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25833 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25834 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25843 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25854 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25864 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25908 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25929 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25941 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25954 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25967 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25968 | 28 | — | 0400-history-search-selection.js |
| selKey | 26001 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26002 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26026 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26051 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26059 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26087 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26095 | 12 | — | 0400-history-search-selection.js |
| selMore | 26107 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26180 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26185 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26197 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26198 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26214 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26223 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26248 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26273 | 12 | — | 0410-memory-keys.js |
| showMemory | 26285 | 6 | — | 0410-memory-keys.js |
| memOp | 26297 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26314 | 3 | — | 0410-memory-keys.js |
| memAdd | 26317 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26367 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26384 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26394 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26400 | 5 | — | 0420-what-is-new.js |
| closeNews | 26407 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26408 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26453 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26476 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26477 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26480 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26491 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26493 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26522 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26532 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26537 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26546 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26596 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26598 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26614 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26623 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26632 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26650 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26672 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26690 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26699 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26716 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26719 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26725 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26734 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26744 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26755 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26778 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26799 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26800 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26814 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26820 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26826 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26841 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26945 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26952 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26980 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26986 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26995 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27002 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27011 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27016 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27021 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27022 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27023 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27032 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27037 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27048 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27055 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27079 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27082 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27099 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27130 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27137 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27140 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27143 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27147 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27158 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27177 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27395 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27413 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27415 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27423 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27426 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27435 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27442 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27449 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27477 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27478 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27482 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27494 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27508 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27570 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27603 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27692 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27705 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27738 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27801 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27803 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27839 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27846 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27848 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27849 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27851 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27851 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27852 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27854 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27856 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27857 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27860 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27864 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27864 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27866 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27867 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27868 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27870 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27872 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27885 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27891 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27894 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27895 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27899 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27960 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27970 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27980 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28083 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28158 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28208 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28281 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28321 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28326 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28332 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28390 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28397 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28399 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28419 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28420 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28421 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28423 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28426 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28427 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28473 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28488 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28492 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28498 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28504 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28550 | 1 | — | 0450-conversion.js |
| fuelFrom | 28551 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28554 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28573 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28575 | 5 | — | 0460-statistics-1.js |
| statNum | 28581 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28596 | 5 | — | 0460-statistics-1.js |
| statVal | 28605 | 4 | — | 0460-statistics-1.js |
| statPlain | 28617 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28628 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28640 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28652 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28665 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28672 | 4 | — | 0460-statistics-1.js |
| statMedian | 28682 | 1 | — | 0460-statistics-1.js |
| statSum | 28686 | 5 | — | 0460-statistics-1.js |
| statOne | 28692 | 17 | — | 0460-statistics-1.js |
| allSame | 28712 | 1 | — | 0460-statistics-1.js |
| statLine | 28715 | 17 | — | 0460-statistics-1.js |
| statR2 | 28734 | 10 | — | 0460-statistics-1.js |
| statModels | 28745 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28864 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28874 | 14 | — | 0460-statistics-1.js |
| slipKey | 28916 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28918 | 155 | — | 0460-statistics-1.js |
| importDecode | 29088 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29105 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29126 | 7 | — | 0460-statistics-1.js |
| importParse | 29134 | 33 | — | 0460-statistics-1.js |
| importFailText | 29167 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29178 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29193 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29268 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29292 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29298 | 2 | — | 0460-statistics-1.js |
| noteWord | 29302 | 1 | — | 0460-statistics-1.js |
| noteUses | 29304 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29318 | 665 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29988 | 9 | — | 0460-statistics-1.js |
| DISTS | 29998 | 7 | — | 0460-statistics-1.js |
| distCheck | 30007 | 7 | — | 0460-statistics-1.js |
| distPdf | 30015 | 14 | — | 0460-statistics-1.js |
| distMoments | 30050 | 7 | — | 0470-statistics-2.js |
| distRange | 30057 | 8 | — | 0470-statistics-2.js |
| distExpr | 30071 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30088 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30131 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30159 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30175 | 8 | — | 0470-statistics-2.js |
| tickNum | 30183 | 1 | — | 0470-statistics-2.js |
| binStep | 30187 | 10 | — | 0470-statistics-2.js |
| statPoly | 30198 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30219 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30221 | 1 | — | 0470-statistics-2.js |
| statsNow | 30227 | 1 | — | 0470-statistics-2.js |
| statsWith | 30234 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30246 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30269 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30283 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31020 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31385 | 1 | — | 0480-tools-1.js |
| toolMatches | 31386 | 6 | — | 0480-tools-1.js |
| toolTexts | 31397 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31410 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31419 | 4 | — | 0480-tools-1.js |
| toolMoment | 31428 | 1 | — | 0480-tools-1.js |
| toolCopy | 31429 | 1 | — | 0480-tools-1.js |
| toolKeep | 31430 | 1 | — | 0480-tools-1.js |
| toolMemo | 31432 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31433 | 1 | — | 0480-tools-1.js |
| itApi | 31434 | 8 | — | 0480-tools-1.js |
| loadCAD | 31443 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31449 | 4 | — | 0480-tools-1.js |
| cadApi | 31453 | 12 | — | 0480-tools-1.js |
| openCAD | 31465 | 4 | — | 0480-tools-1.js |
| pickCad | 31471 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31496 | 8 | — | 0480-tools-1.js |
| cadArrived | 31504 | 26 | — | 0480-tools-1.js |
| loadAR | 31531 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31534 | 4 | — | 0480-tools-1.js |
| arApi | 31540 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31547 | 3 | — | 0480-tools-1.js |
| loadTech | 31553 | 4 | — | 0480-tools-1.js |
| jsonOf | 31557 | 1 | — | 0480-tools-1.js |
| techApi | 31558 | 23 | — | 0480-tools-1.js |
| openTech | 31581 | 3 | — | 0480-tools-1.js |
| addToolLine | 31586 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31599 | 1 | — | 0480-tools-1.js |
| itKindOf | 31604 | 15 | — | 0480-tools-1.js |
| itWork | 31619 | 4 | — | 0480-tools-1.js |
| itPreview | 31624 | 8 | — | 0480-tools-1.js |
| itCommit | 31633 | 8 | — | 0480-tools-1.js |
| updateItBand | 31644 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31660 | 3 | — | 0480-tools-1.js |
| useTool | 31663 | 11 | — | 0480-tools-1.js |
| toolRow | 31674 | 5 | — | 0480-tools-1.js |
| openTools | 31679 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31745 | 2 | — | 0480-tools-1.js |
| PV | 31748 | 23 | — | 0480-tools-1.js |
| PHYS | 31773 | 144 | — | 0480-tools-1.js |
| sigDigits | 31918 | 8 | — | 0480-tools-1.js |
| sigRound | 31928 | 13 | — | 0480-tools-1.js |
| unitShow | 31942 | 1 | — | 0480-tools-1.js |
| supNum | 31943 | 1 | — | 0480-tools-1.js |
| unitDim | 31946 | 8 | — | 0480-tools-1.js |
| physValue | 31956 | 11 | — | 0480-tools-1.js |
| physParse | 31968 | 6 | — | 0480-tools-1.js |
| physSolve | 31975 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32015 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32216 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32217 | 1 | — | 0480-tools-1.js |
| prRng | 32220 | 5 | — | 0480-tools-1.js |
| prGcd | 32225 | 1 | — | 0480-tools-1.js |
| prQ | 32226 | 1 | — | 0480-tools-1.js |
| prQtext | 32227 | 1 | — | 0480-tools-1.js |
| prPoly | 32230 | 9 | — | 0480-tools-1.js |
| prMake | 32240 | 75 | — | 0480-tools-1.js |
| prSteps | 32316 | 1 | — | 0480-tools-1.js |
| prAsk | 32317 | 6 | — | 0480-tools-1.js |
| prAnswer | 32324 | 8 | — | 0480-tools-1.js |
| prParts | 32333 | 7 | — | 0480-tools-1.js |
| prJudge | 32341 | 23 | — | 0480-tools-1.js |
| prHint | 32365 | 11 | — | 0480-tools-1.js |
| prRedo | 32376 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32377 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32378 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32382 | 2 | — | 0480-tools-1.js |
| prIsIT | 32384 | 1 | — | 0480-tools-1.js |
| prSub | 32385 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32386 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32387 | 76 | — | 0480-tools-1.js |
| prAskIT | 32463 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32489 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32501 | 18 | — | 0480-tools-1.js |
| prHintIT | 32520 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32548 | 32 | — | 0480-tools-1.js |
| itGoName | 32696 | 6 | — | 0490-tools-2.js |
| itGo | 32702 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32707 | 23 | — | 0490-tools-2.js |
| openITIndex | 32730 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32744 | 13 | — | 0490-tools-2.js |
| prPrint | 32757 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32767 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32877 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32961 | 1 | — | 0490-tools-2.js |
| cardOf | 32970 | 1 | — | 0490-tools-2.js |
| levelName | 32971 | 1 | — | 0490-tools-2.js |
| openLearn | 32972 | 30 | — | 0490-tools-2.js |
| cardGraph | 33003 | 34 | — | 0490-tools-2.js |
| cardExample | 33040 | 18 | — | 0490-tools-2.js |
| cardSection | 33058 | 1 | — | 0490-tools-2.js |
| symLearned | 33075 | 1 | — | 0490-tools-2.js |
| symDictInto | 33076 | 26 | — | 0490-tools-2.js |
| symExample | 33104 | 5 | — | 0490-tools-2.js |
| symSlider | 33110 | 25 | — | 0490-tools-2.js |
| openSymCard | 33136 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33163 | 33 | — | 0490-tools-2.js |
| openCard | 33197 | 34 | — | 0490-tools-2.js |
| autoArgs | 33232 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33242 | 27 | — | 0490-tools-2.js |
| keyWhere | 33273 | 8 | — | 0490-tools-2.js |
| howShown | 33281 | 1 | — | 0490-tools-2.js |
| howGo | 33282 | 1 | — | 0490-tools-2.js |
| howRow | 33283 | 9 | — | 0490-tools-2.js |
| cardForLine | 33293 | 24 | — | 0490-tools-2.js |
| cardKeys | 33318 | 1 | — | 0490-tools-2.js |
| cardHow | 33323 | 7 | — | 0490-tools-2.js |
| lsE | 33331 | 1 | — | 0490-tools-2.js |
| lsS | 33332 | 1 | — | 0490-tools-2.js |
| lessonFill | 33343 | 10 | — | 0490-tools-2.js |
| prHow | 33354 | 1 | — | 0490-tools-2.js |
| unitSheet | 33357 | 10 | — | 0490-tools-2.js |
| newestLine | 33370 | 1 | — | 0490-tools-2.js |
| openToolId | 33371 | 1 | — | 0490-tools-2.js |
| open3dTry | 33372 | 7 | — | 0490-tools-2.js |
| needLine | 33379 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33380 | 36 | — | 0490-tools-2.js |
| openAppCard | 33416 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33435 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33440 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33448 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33460 | 8 | — | 0500-lists.js |
| openLists | 33468 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33478 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33537 | 2 | — | 0510-result-actions.js |
| copyActs | 33539 | 1 | — | 0510-result-actions.js |
| valueSheet | 33540 | 6 | — | 0510-result-actions.js |
| resultSheet | 33548 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33562 | 7 | — | 0510-result-actions.js |
| keepResult | 33574 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33741 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33943 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33980 | 10 | — | 0520-settings.js |
| fitBar | 33996 | 8 | — | 0520-settings.js |
| fitEntry | 34014 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34030 | 10 | — | 0520-settings.js |
| precisionSheet | 34041 | 14 | — | 0520-settings.js |
| cycle | 34055 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34081 | 5 | — | 0530-about.js |
| shareApp | 34087 | 6 | — | 0530-about.js |
| sendFeedback | 34095 | 9 | — | 0530-about.js |
| openAbout | 34104 | 51 | — | 0530-about.js |
| loadLicenses | 34156 | 10 | — | 0530-about.js |
| openLicenses | 34166 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34196 | 1 | — | 0540-pro.js |
| proPrompt | 34202 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34239 | 5 | — | 0540-pro.js |
| openTerms | 34247 | 1 | — | 0540-pro.js |
| cautionLine | 34253 | 4 | — | 0540-pro.js |
| joinSentences | 34258 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34263 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34275 | 1 | — | 0540-pro.js |
| PRO_LINE | 34277 | 24 | — | 0540-pro.js |
| PRO_INFO | 34302 | 32 | — | 0540-pro.js |
| proFeatures | 34338 | 7 | — | 0540-pro.js |
| proIco | 34368 | 6 | — | 0540-pro.js |
| freeFeatures | 34375 | 6 | — | 0540-pro.js |
| openPro | 34381 | 7 | — | 0540-pro.js |
| proStrip | 34392 | 18 | — | 0540-pro.js |
| fillPro | 34410 | 78 | — | 0540-pro.js |
| buyPro | 34488 | 4 | — | 0540-pro.js |
| restorePro | 34492 | 5 | — | 0540-pro.js |
| proChanged | 34498 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34514 | 30 | — | 0550-export.js |
| plainNumber | 34549 | 4 | — | 0550-export.js |
| clearHistImport | 34561 | 4 | histImport | 0550-export.js |
| importHistory | 34565 | 6 | histImport | 0550-export.js |
| csvContext | 34586 | 6 | — | 0550-export.js |
| readContext | 34592 | 13 | — | 0550-export.js |
| mapSnapshot | 34605 | 1 | — | 0550-export.js |
| fitFormOk | 34610 | 1 | — | 0550-export.js |
| histArith | 34616 | 28 | — | 0550-export.js |
| histValueOk | 34644 | 1 | — | 0550-export.js |
| histDec | 34652 | 1 | — | 0550-export.js |
| histKindCell | 34660 | 1 | — | 0550-export.js |
| histValueCell | 34667 | 1 | — | 0550-export.js |
| histSolFits | 34670 | 9 | — | 0550-export.js |
| histValueFits | 34682 | 21 | — | 0550-export.js |
| histToolFromFile | 34707 | 15 | — | 0550-export.js |
| histKeyExpr | 34723 | 1 | — | 0550-export.js |
| histFromComma | 34725 | 7 | — | 0550-export.js |
| histFromFile | 34736 | 6 | — | 0550-export.js |
| histExprFromFile | 34745 | 4 | — | 0550-export.js |
| histMinute | 34751 | 1 | — | 0550-export.js |
| histFileSame | 34764 | 23 | — | 0550-export.js |
| histAnswerKey | 34790 | 6 | — | 0550-export.js |
| histSameLine | 34799 | 2 | — | 0550-export.js |
| renumberRead | 34805 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34820 | 6 | — | 0550-export.js |
| parseHistoryFile | 34827 | 91 | — | 0550-export.js |
| histCsvKey | 34943 | 1 | — | 0550-export.js |
| readHistoryFile | 34952 | 85 | histPinned | 0550-export.js |
| historyFileText | 35041 | 1 | — | 0550-export.js |
| exportHistory | 35044 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35075 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35080 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35088 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35098 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35104 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35113 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35131 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35161 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35184 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35191 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35226 | 7 | — | 0570-back-pause.js |
| resetKeys | 35237 | 5 | — | 0570-back-pause.js |
| resetSheet | 35242 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35267 | 12 | — | 0570-back-pause.js |
| undoReady | 35281 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35285 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35287 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35290 | 6 | — | 0570-back-pause.js |
| resetAll | 35296 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35326 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35335 | 23 | — | 0570-back-pause.js |
| defsOf | 35358 | 1 | — | 0570-back-pause.js |
| namesGone | 35360 | 10 | — | 0570-back-pause.js |
| putBackLater | 35372 | 7 | — | 0570-back-pause.js |
| resetUndo | 35379 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35440 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35449 | 4 | — | 0570-back-pause.js |
| plainObj | 35453 | 1 | — | 0570-back-pause.js |
| keptInner | 35455 | 1 | — | 0570-back-pause.js |
| nameOk | 35457 | 1 | — | 0570-back-pause.js |
| textOk | 35458 | 1 | — | 0570-back-pause.js |
| defVarOk | 35459 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35460 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35463 | 2 | — | 0570-back-pause.js |
| backupValue | 35466 | 53 | — | 0570-back-pause.js |
| backupCheck | 35522 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35571 | 4 | — | 0570-back-pause.js |
| utf8Size | 35596 | 10 | — | 0570-back-pause.js |
| megabytes | 35606 | 1 | — | 0570-back-pause.js |
| groupedInt | 35607 | 1 | — | 0570-back-pause.js |
| backupOver | 35609 | 35 | — | 0570-back-pause.js |
| backupData | 35645 | 23 | — | 0570-back-pause.js |
| backupExport | 35668 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35705 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35719 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35737 | 13 | — | 0570-back-pause.js |
| backupArrived | 35751 | 7 | — | 0570-back-pause.js |
| backupSheet | 35759 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35789 | 1 | — | 0570-back-pause.js |
| defineEach | 35791 | 12 | — | 0570-back-pause.js |
| backupApply | 35803 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35852 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35853 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35886 | 3 | — | 0580-boot.js |
| activeSkin | 35889 | 1 | — | 0580-boot.js |
| skinFace | 35891 | 6 | — | 0580-boot.js |
| openSettingAt | 35898 | 8 | — | 0580-boot.js |
| openThemes | 35907 | 5 | — | 0580-boot.js |
| closeSkinTip | 35917 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35918 | 21 | skinTip | 0580-boot.js |
| tellBars | 35942 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35952 | 7 | — | 0580-boot.js |
| addKeyHint | 35960 | 4 | — | 0580-boot.js |
| syncKeyHints | 35964 | 6 | — | 0580-boot.js |
| fitKeyHints | 35972 | 13 | — | 0580-boot.js |
| applyTheme | 35986 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36017 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36041 | 20 | — | 0580-boot.js |
| chooseLanguage | 36064 | 5 | — | 0580-boot.js |
| langAutoLabel | 36070 | 5 | — | 0580-boot.js |
| langAutoNote | 36075 | 1 | — | 0580-boot.js |
| setLanguage | 36076 | 25 | — | 0580-boot.js |
| boot | 36125 | 28 | — | 0580-boot.js |
| startupMark | 36158 | 8 | — | 0580-boot.js |
| startEngine | 36166 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
