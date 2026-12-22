# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,046、ページの関数の一番上の関数 1,576、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22407 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30172 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29214 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23780 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22151 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5069 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27077 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25201 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15974 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33605 | 202 | settings | 0520-settings.js |
| openPlot | 13143 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21237 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24419 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31881 | 191 | tools | 0480-tools-1.js |
| openWhole | 8689 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18560 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20231 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19322 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16197 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21029 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30909 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28815 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10958 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25508 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31639 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16762 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15719 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15474 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13820 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20703 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11120 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1531 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2521 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27307 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1403 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10422 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1538 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2027 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2262 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25681 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7836 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2486 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25809 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29088 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1535 | 45 | 2 | keepLine, releaseKept |
| histSel | 1511 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1540 | 7 | 2 | liveCell, liveCellOff |
| page | 1822 | 7 | 2 | setPage, settingsChanged |
| sugData | 12000 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35674 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1511 | 4 | 2 | closeNews, showNews |
| memory | 1513 | 4 | 2 | memAdd, memOp |
| fromBand | 1541 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5046 | 3 | 2 | commit, commitWork |
| stopping | 5046 | 3 | 2 | commit, commitWork |
| skinTip | 35739 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1511 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1540 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1611 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1539 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5046 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11460 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12000 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34421 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 46 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3089 | 11 | 1 | startEngine |
| ansNos | 1420 | 8 | 1 | setAnsNos |
| PRO | 986 | 6 | 1 | proChanged |
| keysFolded | 2071 | 6 | 1 | foldKeys |
| dualKeys | 2027 | 5 | 1 | applyDualKeys |
| histTouching | 1554 | 4 | 1 | histTouchEnd |
| rpnKeys | 1980 | 4 | 1 | buildKeypad |
| digitsSeen | 26522 | 4 | 1 | digitsMark |
| histReveal | 1544 | 3 | 1 | revealHistLine |
| pinch | 1671 | 3 | 1 | bindPinch |
| engineName | 33934 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1539 | 2 | 1 | showPreview |
| progEl | 2199 | 2 | 1 | progBand |
| previewTimer | 3089 | 2 | 1 | exprChanged |
| busyTimer | 5046 | 2 | 1 | commitWork |
| flashTimer | 5340 | 2 | 1 | flashRecorded |
| heldTimer | 340 | 1 | 1 | heldNote |
| fitScales | 644 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 310 | 1 | — | 0020-helpers.js |
| trf | 313 | 1 | — | 0020-helpers.js |
| debounce | 318 | 1 | — | 0020-helpers.js |
| vibrate | 319 | 1 | — | 0020-helpers.js |
| own | 323 | 1 | — | 0020-helpers.js |
| toast | 328 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 341 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 346 | 4 | — | 0020-helpers.js |
| copyText | 352 | 4 | — | 0020-helpers.js |
| openUrl | 356 | 4 | — | 0020-helpers.js |
| manualLang | 370 | 1 | — | 0020-helpers.js |
| manualUrl | 371 | 1 | — | 0020-helpers.js |
| manualPdf | 372 | 1 | — | 0020-helpers.js |
| loadManual | 373 | 11 | — | 0020-helpers.js |
| openManualWeb | 385 | 4 | — | 0020-helpers.js |
| openManual | 390 | 13 | — | 0020-helpers.js |
| renderManual | 403 | 32 | — | 0020-helpers.js |
| manualGo | 435 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 504 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 622 | 1 | — | 0040-settings.js |
| clampText | 623 | 1 | — | 0040-settings.js |
| textFactor | 624 | 1 | — | 0040-settings.js |
| textScale | 625 | 1 | — | 0040-settings.js |
| histScale | 626 | 1 | — | 0040-settings.js |
| wrapMode | 634 | 1 | — | 0040-settings.js |
| wrapChars | 635 | 1 | — | 0040-settings.js |
| applyWrap | 636 | 5 | — | 0040-settings.js |
| applyTextSize | 645 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 661 | 5 | refitT | 0040-settings.js |
| setTextFactor | 668 | 8 | — | 0040-settings.js |
| saveSettings | 726 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 746 | 4 | — | 0050-number-format.js |
| localeFormat | 753 | 11 | — | 0050-number-format.js |
| groupLike | 771 | 14 | — | 0050-number-format.js |
| applyNumFmt | 786 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 808 | 13 | — | 0050-number-format.js |
| isDigit | 821 | 1 | — | 0050-number-format.js |
| ungroupDots | 827 | 4 | — | 0050-number-format.js |
| toInternal | 831 | 10 | — | 0050-number-format.js |
| toDisplay | 842 | 8 | — | 0050-number-format.js |
| mathSource | 865 | 13 | — | 0050-number-format.js |
| commaMath | 879 | 17 | — | 0050-number-format.js |
| decSign | 897 | 1 | — | 0050-number-format.js |
| digitSpaces | 909 | 21 | — | 0050-number-format.js |
| groupedRun | 933 | 11 | — | 0050-number-format.js |
| formatProblem | 945 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 987 | 8 | — | 0060-pro.js |
| proOffered | 995 | 1 | — | 0060-pro.js |
| hasPro | 996 | 1 | — | 0060-pro.js |
| proGate | 1067 | 6 | — | 0060-pro.js |
| maxPrecision | 1073 | 1 | — | 0060-pro.js |
| try3dLeft | 1083 | 4 | — | 0060-pro.js |
| can3d | 1087 | 1 | — | 0060-pro.js |
| may3d | 1089 | 1 | — | 0060-pro.js |
| open3dOk | 1091 | 6 | — | 0060-pro.js |
| startTry3d | 1097 | 6 | — | 0060-pro.js |
| endTry3d | 1104 | 7 | — | 0060-pro.js |
| showTry3d | 1111 | 1 | — | 0060-pro.js |
| trycadLeft | 1116 | 1 | — | 0060-pro.js |
| trycadMark | 1120 | 1 | — | 0060-pro.js |
| trycadWasOn | 1121 | 1 | — | 0060-pro.js |
| cadOk | 1122 | 12 | — | 0060-pro.js |
| endTrycad | 1134 | 6 | — | 0060-pro.js |
| left3d | 1142 | 6 | — | 0060-pro.js |
| reviewApi | 1172 | 4 | — | 0060-pro.js |
| reviewRec | 1176 | 1 | — | 0060-pro.js |
| installTime | 1184 | 6 | — | 0060-pro.js |
| reviewWhy | 1191 | 22 | — | 0060-pro.js |
| reviewMoment | 1214 | 6 | — | 0060-pro.js |
| askReview | 1220 | 6 | — | 0060-pro.js |
| reviewNote | 1226 | 1 | — | 0060-pro.js |
| noteUse | 1232 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1237 | 9 | — | 0060-pro.js |
| reviewDone | 1247 | 7 | — | 0060-pro.js |
| decimalsOnly | 1261 | 1 | — | 0060-pro.js |
| optsFor | 1262 | 4 | — | 0060-pro.js |
| addNotes | 1269 | 4 | — | 0060-pro.js |
| exactBeside | 1276 | 4 | — | 0060-pro.js |
| plainerForms | 1280 | 16 | — | 0060-pro.js |
| engineOpts | 1296 | 7 | — | 0060-pro.js |
| timeLimit | 1310 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1328 | 14 | — | 0070-history.js |
| histLineCheck | 1368 | 16 | — | 0070-history.js |
| validAnsNo | 1384 | 1 | — | 0070-history.js |
| histNoOf | 1402 | 1 | — | 0070-history.js |
| numberLines | 1405 | 6 | histNo | 0070-history.js |
| ansSkip | 1419 | 1 | — | 0070-history.js |
| setAnsNos | 1428 | 4 | ansNos | 0070-history.js |
| ansOf | 1434 | 13 | — | 0070-history.js |
| ansFollowHistory | 1449 | 12 | — | 0070-history.js |
| ansNowIndex | 1462 | 6 | — | 0070-history.js |
| toAsk | 1483 | 1 | — | 0070-history.js |
| askUses | 1484 | 16 | — | 0070-history.js |
| saveHistoryNow | 1501 | 1 | — | 0070-history.js |
| trimHistory | 1504 | 6 | — | 0070-history.js |
| clip | 1516 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1565 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1571 | 1 | — | 0080-elements-1.js |
| histUser | 1572 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1573 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1599 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1614 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1625 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1647 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1653 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1672 | 1 | — | 0080-elements-1.js |
| pinchApply | 1675 | 9 | — | 0080-elements-1.js |
| freezeLong | 1688 | 9 | — | 0080-elements-1.js |
| thawLong | 1697 | 1 | — | 0080-elements-1.js |
| bindPinch | 1698 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1808 | 1 | — | 0080-elements-1.js |
| makeKey | 1847 | 44 | — | 0080-elements-1.js |
| bindPress | 1894 | 26 | — | 0080-elements-1.js |
| openVarPop | 1923 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1937 | 1 | — | 0080-elements-1.js |
| symPage | 1941 | 22 | — | 0080-elements-1.js |
| symFields | 1964 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1981 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2029 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2052 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2053 | 12 | — | 0080-elements-1.js |
| foldKeys | 2072 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2088 | 35 | — | 0080-elements-1.js |
| setPage | 2123 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2136 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2149 | 9 | — | 0080-elements-1.js |
| progOn | 2169 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2170 | 4 | — | 0080-elements-1.js |
| progType | 2175 | 7 | — | 0080-elements-1.js |
| progInt | 2183 | 5 | — | 0080-elements-1.js |
| progParts | 2188 | 11 | — | 0080-elements-1.js |
| progBand | 2200 | 10 | progEl | 0080-elements-1.js |
| progSave | 2210 | 1 | — | 0080-elements-1.js |
| rpnClean | 2226 | 9 | — | 0080-elements-1.js |
| rpnItem | 2236 | 8 | — | 0080-elements-1.js |
| rpnLine | 2245 | 1 | — | 0080-elements-1.js |
| rpnFill | 2247 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2254 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2261 | 1 | — | 0080-elements-1.js |
| rpnSave | 2263 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2264 | 1 | — | 0080-elements-1.js |
| rpnKey | 2268 | 7 | — | 0080-elements-1.js |
| rpnArg | 2278 | 14 | — | 0080-elements-1.js |
| rpnWork | 2295 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2305 | 1 | — | 0080-elements-1.js |
| rpnTake | 2306 | 15 | — | 0080-elements-1.js |
| rpnOp | 2321 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2346 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2357 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2368 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2374 | 7 | — | 0080-elements-1.js |
| rpnShown | 2385 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2398 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2429 | 6 | — | 0080-elements-1.js |
| progRefresh | 2436 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2441 | 37 | — | 0080-elements-1.js |
| offerUndo | 2487 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2492 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2510 | 8 | — | 0080-elements-1.js |
| tgt | 2522 | 1 | — | 0080-elements-1.js |
| targetChanged | 2523 | 1 | — | 0080-elements-1.js |
| boxSelected | 2525 | 1 | — | 0080-elements-1.js |
| insert | 2526 | 32 | — | 0080-elements-1.js |
| naturalKey | 2563 | 17 | — | 0080-elements-1.js |
| naturalMove | 2582 | 11 | — | 0080-elements-1.js |
| mlOn | 2600 | 1 | — | 0080-elements-1.js |
| mlLoad | 2601 | 10 | — | 0080-elements-1.js |
| mlSetup | 2612 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2641 | 1 | — | 0080-elements-1.js |
| mlFromField | 2644 | 12 | — | 0080-elements-1.js |
| mlChanged | 2657 | 12 | — | 0080-elements-1.js |
| mlTidy | 2672 | 5 | — | 0080-elements-1.js |
| mlWords | 2678 | 5 | — | 0080-elements-1.js |
| mlTeX | 2688 | 15 | — | 0080-elements-1.js |
| mlInsert | 2704 | 11 | — | 0080-elements-1.js |
| mlAction | 2716 | 9 | — | 0080-elements-1.js |
| action | 2725 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2815 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2933 | 14 | — | 0080-elements-1.js |
| autosize | 2947 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2969 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2976 | 15 | — | 0080-elements-1.js |
| revealX | 2991 | 15 | — | 0080-elements-1.js |
| focusExpr | 3006 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3024 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3056 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3072 | 7 | — | 0090-elements-2.js |
| normalizeField | 3079 | 7 | — | 0090-elements-2.js |
| noteField | 3096 | 9 | — | 0090-elements-2.js |
| stepField | 3105 | 13 | — | 0090-elements-2.js |
| syncTyping | 3120 | 1 | — | 0090-elements-2.js |
| exprChanged | 3121 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3142 | 1 | — | 0090-elements-2.js |
| updateMathView | 3146 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3176 | 8 | — | 0090-elements-2.js |
| mathMarks | 3187 | 9 | — | 0090-elements-2.js |
| naturalSource | 3199 | 8 | — | 0090-elements-2.js |
| revealAt | 3207 | 10 | — | 0090-elements-2.js |
| revealIn | 3218 | 5 | — | 0090-elements-2.js |
| inputNotes | 3255 | 80 | — | 0090-elements-2.js |
| withNotes | 3336 | 10 | — | 0090-elements-2.js |
| previewFor | 3348 | 25 | — | 0090-elements-2.js |
| runPreview | 3373 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3410 | 16 | — | 0090-elements-2.js |
| shownText | 3427 | 6 | — | 0090-elements-2.js |
| displayResult | 3433 | 6 | — | 0090-elements-2.js |
| copyResultText | 3441 | 5 | — | 0090-elements-2.js |
| latexOf | 3449 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3483 | 20 | — | 0090-elements-2.js |
| ungroupText | 3505 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3511 | 4 | — | 0090-elements-2.js |
| resultText | 3515 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3526 | 40 | — | 0090-elements-2.js |
| supText | 3579 | 1 | — | 0090-elements-2.js |
| topApprox | 3581 | 13 | — | 0090-elements-2.js |
| resultLines | 3595 | 7 | — | 0090-elements-2.js |
| hasUnits | 3603 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3608 | 7 | — | 0090-elements-2.js |
| numberNodes | 3618 | 41 | — | 0090-elements-2.js |
| plainInto | 3660 | 13 | — | 0090-elements-2.js |
| groupText | 3679 | 14 | — | 0090-elements-2.js |
| mathWords | 3697 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3761 | 8 | — | 0090-elements-2.js |
| mjLoad | 3775 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3795 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3832 | 7 | — | 0090-elements-2.js |
| showResult | 3839 | 20 | — | 0090-elements-2.js |
| fitLines | 3861 | 27 | — | 0090-elements-2.js |
| mathResult | 3894 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4034 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4035 | 6 | — | 0090-elements-2.js |
| endsOpen | 4042 | 1 | — | 0090-elements-2.js |
| localMessage | 4043 | 13 | — | 0090-elements-2.js |
| sayable | 4064 | 1 | — | 0090-elements-2.js |
| POLE | 4065 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4066 | 1 | — | 0090-elements-2.js |
| typedCall | 4068 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4079 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4092 | 1 | — | 0100-giac-1.js |
| casKind | 4093 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4112 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4124 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4134 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4144 | 10 | — | 0100-giac-1.js |
| casHint | 4155 | 13 | — | 0100-giac-1.js |
| casLoad | 4171 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4175 | 9 | — | 0100-giac-1.js |
| casFailText | 4186 | 1 | — | 0100-giac-1.js |
| casPlain | 4193 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4194 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4199 | 6 | — | 0100-giac-1.js |
| casSame | 4207 | 5 | — | 0100-giac-1.js |
| casNum | 4228 | 6 | — | 0100-giac-1.js |
| casClose | 4236 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4241 | 1 | — | 0100-giac-1.js |
| listOf | 4242 | 1 | — | 0100-giac-1.js |
| casCheck | 4243 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4351 | 5 | — | 0100-giac-1.js |
| casDefinite | 4361 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4413 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4445 | 23 | — | 0100-giac-1.js |
| topSplit | 4469 | 9 | — | 0100-giac-1.js |
| casAngled | 4484 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4490 | 12 | — | 0100-giac-1.js |
| casTry | 4502 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4637 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4656 | 65 | — | 0100-giac-1.js |
| topArgs | 4722 | 10 | — | 0100-giac-1.js |
| engineForm | 4736 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4737 | 77 | — | 0100-giac-1.js |
| exactAgain | 4825 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4836 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4873 | 15 | — | 0100-giac-1.js |
| quantityName | 4888 | 1 | — | 0100-giac-1.js |
| dimText | 4890 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4902 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4907 | 25 | — | 0100-giac-1.js |
| showPreview | 4940 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4952 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4953 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4954 | 36 | — | 0100-giac-1.js |
| inchHint | 4993 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5004 | 1 | — | 0100-giac-1.js |
| symbolNote | 5007 | 20 | — | 0100-giac-1.js |
| inchNote | 5027 | 11 | — | 0100-giac-1.js |
| cutMessage | 5039 | 6 | — | 0100-giac-1.js |
| commit | 5057 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5069 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5334 | 1 | — | 0100-giac-1.js |
| keptStale | 5335 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5337 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5341 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5348 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5392 | 19 | — | 0100-giac-1.js |
| releaseKept | 5413 | 31 | kept | 0100-giac-1.js |
| keptCut | 5449 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5497 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5520 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5530 | 16 | — | 0100-giac-1.js |
| definitionMade | 5546 | 27 | — | 0100-giac-1.js |
| setInput | 5573 | 8 | — | 0100-giac-1.js |
| hasAns | 5587 | 1 | — | 0110-giac-2.js |
| ansResolved | 5588 | 13 | — | 0110-giac-2.js |
| ansAgain | 5606 | 22 | ansLater | 0110-giac-2.js |
| announce | 5651 | 7 | — | 0110-giac-2.js |
| formBoxes | 5684 | 1 | — | 0110-giac-2.js |
| cfRow | 5686 | 1 | — | 0110-giac-2.js |
| cfCol | 5687 | 1 | — | 0110-giac-2.js |
| cfOp | 5688 | 1 | — | 0110-giac-2.js |
| cfBig | 5689 | 1 | — | 0110-giac-2.js |
| cfT | 5690 | 1 | — | 0110-giac-2.js |
| cfLbl | 5691 | 1 | — | 0110-giac-2.js |
| textWidth | 5791 | 1 | — | 0110-giac-2.js |
| cfTeX | 5793 | 1 | — | 0110-giac-2.js |
| renderTeX | 5794 | 4 | — | 0110-giac-2.js |
| scanBox | 5802 | 11 | — | 0110-giac-2.js |
| boxText | 5814 | 5 | — | 0110-giac-2.js |
| isName | 5819 | 1 | — | 0110-giac-2.js |
| asUnknown | 5822 | 5 | — | 0110-giac-2.js |
| formUnknown | 5830 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5832 | 9 | — | 0110-giac-2.js |
| formVar | 5842 | 5 | — | 0110-giac-2.js |
| formValue | 5847 | 10 | — | 0110-giac-2.js |
| eqNames | 5858 | 4 | — | 0110-giac-2.js |
| countEq | 5862 | 1 | — | 0110-giac-2.js |
| formProblems | 5864 | 36 | — | 0110-giac-2.js |
| formMissing | 5901 | 9 | — | 0110-giac-2.js |
| openForm | 5911 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6032 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6094 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6118 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6168 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6172 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6207 | 7 | — | 0110-giac-2.js |
| showCellPos | 6214 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6219 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6247 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6257 | 1 | — | 0110-giac-2.js |
| buildEquations | 6258 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6292 | 2 | — | 0110-giac-2.js |
| removeEquation | 6294 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6305 | 6 | — | 0110-giac-2.js |
| eqSide | 6312 | 5 | — | 0110-giac-2.js |
| solveExpr | 6317 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6331 | 4 | — | 0110-giac-2.js |
| closeForm | 6335 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6347 | 4 | — | 0110-giac-2.js |
| focusBox | 6354 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6363 | 11 | — | 0110-giac-2.js |
| formEnter | 6377 | 17 | — | 0110-giac-2.js |
| formChanged | 6394 | 63 | — | 0110-giac-2.js |
| revealResult | 6461 | 14 | — | 0110-giac-2.js |
| formInsert | 6476 | 17 | — | 0110-giac-2.js |
| formCalculate | 6493 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6526 | 8 | — | 0110-giac-2.js |
| formRestore | 6534 | 8 | — | 0110-giac-2.js |
| formRemember | 6543 | 19 | — | 0110-giac-2.js |
| keepDraft | 6565 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6570 | 5 | — | 0110-giac-2.js |
| formStep | 6576 | 14 | — | 0110-giac-2.js |
| formClear | 6590 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6601 | 23 | — | 0110-giac-2.js |
| matrixCells | 6625 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6635 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6648 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6665 | 11 | — | 0110-giac-2.js |
| pasteValue | 6678 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6686 | 10 | — | 0110-giac-2.js |
| pastedValues | 6697 | 12 | — | 0110-giac-2.js |
| pasteText | 6711 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6717 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6784 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6793 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6822 | 27 | — | 0110-giac-2.js |
| parseBlock | 6849 | 17 | — | 0110-giac-2.js |
| formPaste | 6866 | 42 | — | 0110-giac-2.js |
| splitTop | 6910 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6921 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6964 | 8 | — | 0110-giac-2.js |
| hasX | 6978 | 1 | — | 0110-giac-2.js |
| hasVar | 6979 | 1 | — | 0110-giac-2.js |
| r6 | 6980 | 1 | — | 0110-giac-2.js |
| eqVars | 6981 | 4 | — | 0110-giac-2.js |
| formGraphable | 6985 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7005 | 11 | — | 0110-giac-2.js |
| around | 7016 | 1 | — | 0110-giac-2.js |
| pairText | 7017 | 1 | — | 0110-giac-2.js |
| formGraph | 7018 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7102 | 11 | — | 0120-giac-3.js |
| plotSystem | 7114 | 15 | — | 0120-giac-3.js |
| matrixRows | 7140 | 15 | — | 0120-giac-3.js |
| graphRoute | 7155 | 32 | — | 0120-giac-3.js |
| graphOf | 7187 | 23 | — | 0120-giac-3.js |
| graphLabel | 7211 | 2 | — | 0120-giac-3.js |
| plottable | 7218 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7227 | 1 | — | 0120-giac-3.js |
| beforeClose | 7229 | 4 | — | 0120-giac-3.js |
| selectBox | 7235 | 17 | — | 0120-giac-3.js |
| firstPart | 7254 | 5 | — | 0120-giac-3.js |
| referenceParts | 7272 | 1 | — | 0120-giac-3.js |
| referenceText | 7273 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7274 | 1 | — | 0120-giac-3.js |
| lineRefs | 7276 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7277 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7299 | 16 | — | 0120-giac-3.js |
| rowValue | 7320 | 7 | — | 0120-giac-3.js |
| insertText | 7330 | 7 | — | 0120-giac-3.js |
| wrapValue | 7337 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7351 | 7 | — | 0120-giac-3.js |
| roundHowText | 7359 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7365 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7390 | 4 | — | 0120-giac-3.js |
| halfUlp | 7395 | 5 | — | 0120-giac-3.js |
| keptValue | 7407 | 7 | — | 0120-giac-3.js |
| applyUnc | 7416 | 10 | — | 0120-giac-3.js |
| settlePM | 7430 | 1 | — | 0120-giac-3.js |
| settleUnc | 7435 | 21 | — | 0120-giac-3.js |
| pmRight | 7474 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7475 | 1 | — | 0120-giac-3.js |
| lossKind | 7476 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7491 | 1 | — | 0120-giac-3.js |
| lossFound | 7494 | 17 | — | 0120-giac-3.js |
| settleLoss | 7513 | 31 | — | 0120-giac-3.js |
| lossPreview | 7546 | 6 | — | 0120-giac-3.js |
| decParts | 7554 | 6 | — | 0120-giac-3.js |
| sigDigits | 7561 | 1 | — | 0120-giac-3.js |
| roundSig | 7563 | 12 | — | 0120-giac-3.js |
| decAgree | 7576 | 7 | — | 0120-giac-3.js |
| curPrecision | 7584 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7588 | 1 | — | 0120-giac-3.js |
| ansBack | 7604 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7623 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7626 | 1 | — | 0120-giac-3.js |
| bigTried | 7627 | 1 | — | 0120-giac-3.js |
| hpGet | 7628 | 1 | — | 0120-giac-3.js |
| selUnc | 7632 | 5 | — | 0120-giac-3.js |
| lineUsable | 7638 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7640 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7644 | 5 | — | 0120-giac-3.js |
| refApprox | 7650 | 10 | — | 0120-giac-3.js |
| refineRefs | 7664 | 30 | — | 0120-giac-3.js |
| lineAgain | 7699 | 1 | — | 0120-giac-3.js |
| bigExact | 7700 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7742 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7754 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7760 | 4 | — | 0120-giac-3.js |
| insertResult | 7765 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7803 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7812 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7814 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7820 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7821 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7829 | 1 | — | 0120-giac-3.js |
| renderHistory | 7837 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7876 | 4 | — | 0120-giac-3.js |
| drawOlder | 7880 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7895 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7899 | 12 | — | 0120-giac-3.js |
| historyItem | 7912 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7975 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8001 | 16 | — | 0120-giac-3.js |
| oneItems | 8022 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8023 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8024 | 11 | — | 0120-giac-3.js |
| oneLines | 8035 | 14 | — | 0120-giac-3.js |
| edgeFade | 8051 | 6 | — | 0120-giac-3.js |
| fadeSel | 8061 | 1 | — | 0120-giac-3.js |
| fadesIn | 8062 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8075 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8084 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8110 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8161 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8162 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8170 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8204 | 89 | — | 0120-giac-3.js |
| functionOfX | 8296 | 8 | — | 0120-giac-3.js |
| outerParens | 8305 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8324 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8383 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8393 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8403 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8416 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8420 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8432 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8443 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8446 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8466 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8472 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8473 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8480 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8509 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8510 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8514 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8534 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8647 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8689 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8878 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8943 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8975 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8995 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10107 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10119 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10142 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10145 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10149 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10166 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10167 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10179 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10190 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10252 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10291 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10406 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10448 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10455 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10456 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10469 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10470 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10471 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10477 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10503 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10511 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10577 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10619 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10628 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10637 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10646 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10656 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10670 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10686 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10691 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10703 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10704 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10705 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10707 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10710 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10717 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10729 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10730 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10732 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10741 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10744 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10755 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10756 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10773 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10788 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10789 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10791 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10838 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10856 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10864 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10885 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10886 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10897 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10910 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10944 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10958 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11112 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11121 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11139 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11148 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11169 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11175 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11196 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11202 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11212 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11227 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11259 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11264 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11303 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11322 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11366 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11433 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11441 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11461 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11466 | 14 | — | 0160-examples.js |
| runStarter | 11480 | 6 | nextOpts | 0160-examples.js |
| useExample | 11630 | 5 | — | 0160-examples.js |
| openExamples | 11635 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11669 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11704 | 7 | — | 0170-catalogs.js |
| catName | 11748 | 1 | — | 0170-catalogs.js |
| openCatalog | 11867 | 73 | — | 0170-catalogs.js |
| catalogRow | 11940 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11973 | 11 | — | 0170-catalogs.js |
| useItem | 11984 | 5 | — | 0170-catalogs.js |
| unitText | 12026 | 5 | — | 0170-catalogs.js |
| loadSugData | 12031 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12038 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12066 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12082 | 15 | — | 0170-catalogs.js |
| unitsIn | 12099 | 14 | — | 0170-catalogs.js |
| unitNote | 12113 | 1 | — | 0170-catalogs.js |
| conversionChips | 12115 | 13 | — | 0170-catalogs.js |
| nameChips | 12130 | 40 | — | 0170-catalogs.js |
| unitCategory | 12171 | 4 | — | 0170-catalogs.js |
| showSuggest | 12175 | 11 | — | 0170-catalogs.js |
| applySuggest | 12187 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12208 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12250 | 62 | — | 0170-catalogs.js |
| argContext | 12317 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12335 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12371 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12399 | 1 | — | 0180-plot.js |
| topParts | 12401 | 12 | — | 0180-plot.js |
| topEquals | 12414 | 9 | — | 0180-plot.js |
| lineItems | 12426 | 28 | — | 0180-plot.js |
| equal2dKey | 12458 | 1 | — | 0180-plot.js |
| equal2dFor | 12459 | 9 | — | 0180-plot.js |
| plotItems | 12468 | 7 | — | 0180-plot.js |
| itemDefines | 12478 | 1 | — | 0180-plot.js |
| boxKind | 12492 | 1 | — | 0180-plot.js |
| tRange | 12494 | 1 | — | 0180-plot.js |
| sampleCurve | 12496 | 27 | — | 0180-plot.js |
| marchCells | 12525 | 48 | — | 0180-plot.js |
| gridAxis | 12573 | 1 | — | 0180-plot.js |
| computeImplicit | 12575 | 50 | — | 0180-plot.js |
| implicitWindow | 12626 | 8 | — | 0180-plot.js |
| shownExpr | 12637 | 1 | — | 0180-plot.js |
| setItems | 12638 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12678 | 1 | — | 0190-sliders.js |
| sliderLetters | 12680 | 13 | — | 0190-sliders.js |
| withSliders | 12694 | 4 | — | 0190-sliders.js |
| sliderOf | 12701 | 9 | — | 0190-sliders.js |
| sliderSet | 12710 | 5 | — | 0190-sliders.js |
| sliderNum | 12716 | 5 | — | 0190-sliders.js |
| sliderValues | 12721 | 5 | — | 0190-sliders.js |
| sliderShown | 12726 | 1 | — | 0190-sliders.js |
| sliderBox | 12729 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12855 | 22 | — | 0190-sliders.js |
| sliderGif | 12879 | 39 | — | 0190-sliders.js |
| frameWithBand | 12919 | 12 | — | 0190-sliders.js |
| closedCurve | 12933 | 6 | — | 0190-sliders.js |
| selfCrossings | 12945 | 35 | — | 0190-sliders.js |
| crossesItself | 12980 | 38 | — | 0190-sliders.js |
| overlapShare | 13021 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13057 | 1 | — | 0190-sliders.js |
| curveValue | 13058 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13072 | 23 | — | 0190-sliders.js |
| computeCurves | 13095 | 9 | — | 0190-sliders.js |
| curvesBox | 13105 | 8 | — | 0190-sliders.js |
| drawCurves | 13113 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13133 | 10 | — | 0190-sliders.js |
| openPlot | 13143 | 197 | — | 0190-sliders.js |
| openPlotWith | 13348 | 30 | — | 0190-sliders.js |
| askEngine | 13384 | 4 | — | 0190-sliders.js |
| numValue | 13392 | 4 | — | 0190-sliders.js |
| exactText | 13397 | 4 | — | 0190-sliders.js |
| applyPending | 13402 | 45 | — | 0190-sliders.js |
| compute | 13447 | 92 | — | 0190-sliders.js |
| autoView | 13539 | 50 | — | 0190-sliders.js |
| ctlRoom | 13590 | 4 | — | 0190-sliders.js |
| withoutRoom | 13595 | 5 | — | 0190-sliders.js |
| gifRoom | 13601 | 5 | — | 0190-sliders.js |
| niceStep | 13606 | 6 | — | 0190-sliders.js |
| engineNum | 13613 | 3 | — | 0190-sliders.js |
| fmt | 13617 | 7 | — | 0190-sliders.js |
| gridValues | 13626 | 8 | — | 0190-sliders.js |
| viewOk | 13635 | 4 | — | 0190-sliders.js |
| draw | 13639 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13750 | 27 | — | 0190-sliders.js |
| shortValue | 13779 | 10 | — | 0190-sliders.js |
| zoom | 13789 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13820 | 134 | — | 0190-sliders.js |
| showPoint | 13954 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13980 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14029 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14030 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14035 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14051 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14055 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14056 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14071 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14098 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14108 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14129 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14181 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14186 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14188 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14197 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14208 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14219 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14230 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14254 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14267 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14288 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14295 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14302 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14321 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14339 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14341 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14354 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14381 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14383 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14388 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14401 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14409 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14411 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14430 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14453 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14459 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14466 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14485 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14511 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14523 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14536 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14543 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14544 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14546 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14547 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14553 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14570 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14597 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14665 | 56 | — | 0230-area.js |
| syncAreaBox | 14722 | 8 | — | 0230-area.js |
| setAreaOpen | 14732 | 11 | — | 0230-area.js |
| revToggled | 14745 | 11 | — | 0230-area.js |
| revFailed | 14764 | 6 | — | 0230-area.js |
| revLit | 14770 | 1 | — | 0230-area.js |
| revTo3d | 14771 | 25 | — | 0230-area.js |
| revHint | 14798 | 5 | — | 0230-area.js |
| revReady | 14805 | 7 | — | 0230-area.js |
| buildShapes | 14816 | 27 | — | 0230-area.js |
| buildShapes2d | 14843 | 1 | — | 0230-area.js |
| drawShape2d | 14846 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14857 | 19 | — | 0230-area.js |
| areaG | 14876 | 1 | — | 0230-area.js |
| areaTyped | 14880 | 1 | — | 0230-area.js |
| areaPairChanged | 14881 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14948 | 16 | — | 0230-area.js |
| findCrossings | 14966 | 32 | — | 0230-area.js |
| niceNumber | 15000 | 14 | — | 0230-area.js |
| short | 15014 | 1 | — | 0230-area.js |
| numberPart | 15016 | 4 | — | 0230-area.js |
| splitRoots | 15021 | 8 | — | 0230-area.js |
| computeArea | 15032 | 10 | — | 0230-area.js |
| areaKey | 15043 | 4 | — | 0230-area.js |
| showAreaMode | 15047 | 7 | — | 0230-area.js |
| setAreaMode | 15054 | 11 | — | 0230-area.js |
| revealArea | 15066 | 9 | — | 0230-area.js |
| computeAreaOnly | 15076 | 72 | — | 0230-area.js |
| numberPartVec | 15148 | 1 | — | 0230-area.js |
| seriesY | 15151 | 11 | — | 0230-area.js |
| drawArea | 15162 | 88 | — | 0230-area.js |
| fmtK | 15251 | 5 | — | 0230-area.js |
| revState | 15257 | 4 | — | 0230-area.js |
| revUndoable | 15261 | 12 | — | 0230-area.js |
| revRestore | 15273 | 7 | — | 0230-area.js |
| revOpen | 15281 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15300 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15301 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15303 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15308 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15318 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15321 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15334 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15368 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15375 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15383 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15403 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15413 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15417 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15472 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15474 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15612 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15639 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15719 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15863 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15895 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15908 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15924 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15925 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15927 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15939 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15952 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15959 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15963 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15974 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16180 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16197 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16363 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16381 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16384 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16408 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16428 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16435 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16460 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16473 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16539 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16653 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16688 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16701 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16731 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16753 | 1 | — | 0260-volume.js |
| shapeTo3d | 16755 | 7 | — | 0260-volume.js |
| buildVolume3d | 16762 | 143 | — | 0260-volume.js |
| volumeAuto | 16907 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16919 | 6 | — | 0260-volume.js |
| drawSphere | 16927 | 25 | — | 0260-volume.js |
| clearVolume | 16953 | 8 | — | 0260-volume.js |
| setVolumeShade | 16963 | 15 | — | 0260-volume.js |
| solidNow | 16986 | 7 | — | 0260-volume.js |
| showSolidValues | 16993 | 17 | — | 0260-volume.js |
| solidRefresh | 17011 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17016 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17023 | 30 | — | 0260-volume.js |
| volumeSetup | 17054 | 10 | — | 0260-volume.js |
| realRegion | 17074 | 9 | — | 0260-volume.js |
| findRealRegion | 17083 | 58 | — | 0260-volume.js |
| signChanges | 17142 | 9 | — | 0260-volume.js |
| polar | 17151 | 1 | — | 0260-volume.js |
| regionExpr | 17154 | 6 | — | 0260-volume.js |
| regionNumeric | 17162 | 10 | — | 0260-volume.js |
| regionDigits | 17173 | 1 | — | 0260-volume.js |
| regionExact | 17179 | 1 | — | 0260-volume.js |
| regionIntegral | 17182 | 9 | — | 0260-volume.js |
| aboutValue | 17192 | 1 | — | 0260-volume.js |
| computeVolume | 17195 | 32 | — | 0260-volume.js |
| encOffer | 17230 | 9 | — | 0260-volume.js |
| computeSurface | 17241 | 64 | — | 0260-volume.js |
| encD | 17328 | 1 | — | 0260-volume.js |
| encGrid | 17330 | 5 | — | 0260-volume.js |
| encParts | 17336 | 22 | — | 0260-volume.js |
| encEdge | 17360 | 14 | — | 0260-volume.js |
| nearSimples | 17375 | 12 | — | 0260-volume.js |
| nearSimple | 17387 | 1 | — | 0260-volume.js |
| shiftSq | 17389 | 1 | — | 0260-volume.js |
| encValues | 17391 | 1 | — | 0260-volume.js |
| encRound | 17393 | 39 | — | 0260-volume.js |
| encRect | 17434 | 33 | — | 0260-volume.js |
| encSum | 17469 | 28 | — | 0260-volume.js |
| encNumeric | 17499 | 6 | — | 0260-volume.js |
| encText | 17506 | 12 | — | 0260-volume.js |
| encExpr | 17520 | 13 | — | 0260-volume.js |
| encIntegral | 17535 | 20 | — | 0260-volume.js |
| encRegion | 17558 | 34 | — | 0260-volume.js |
| computeEnclosed | 17593 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17683 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17684 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17698 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17715 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17717 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17816 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17888 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17905 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17905 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17907 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17914 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17929 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17937 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17943 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17977 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17987 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17999 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18083 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18089 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18107 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18180 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18182 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18191 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18216 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18247 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18313 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18333 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18346 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18357 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18358 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18364 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18414 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18415 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18421 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18445 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18454 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18485 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18492 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18495 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18502 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18520 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18524 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18547 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18554 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18559 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18560 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18740 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18753 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18803 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18811 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18827 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18861 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18879 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18880 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18887 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18893 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18905 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18910 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18925 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18944 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18965 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19015 | 10 | — | 0290-3d-plot-1.js |
| labText | 19026 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19029 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19030 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19041 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19056 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19061 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19080 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19095 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19124 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19126 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19128 | 1 | — | 0290-3d-plot-1.js |
| digits | 19130 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19140 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19144 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19151 | 29 | — | 0290-3d-plot-1.js |
| digText | 19181 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19190 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19192 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19194 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19198 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19210 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19290 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19299 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19315 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19322 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19491 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19518 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19547 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19568 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19580 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19593 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19606 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19666 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19669 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19698 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19776 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19807 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19849 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19895 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19902 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19908 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19917 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19922 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19928 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19929 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19930 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19934 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19935 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19936 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19944 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19996 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20020 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20077 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20107 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20138 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20162 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20169 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20224 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20231 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20442 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20461 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20504 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20507 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20508 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20510 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20514 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20520 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20635 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20683 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20703 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20838 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20851 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20908 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21029 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21194 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21237 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21437 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21458 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21460 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21471 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21490 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21521 | 1 | — | 0310-3d-plot-3.js |
| pp | 21523 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21526 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21533 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21543 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21550 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21588 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21628 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21636 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21643 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21673 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21675 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21682 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21699 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21713 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21788 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21903 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21973 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22002 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22055 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22080 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22139 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22151 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22403 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22407 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23190 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23203 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23224 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23255 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23475 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23476 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23478 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23487 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23488 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23490 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23493 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23494 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23500 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23511 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23512 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23525 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23558 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23570 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23590 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23613 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23637 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23658 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23673 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23693 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23718 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23728 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23751 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23780 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24304 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24310 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24312 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24331 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24389 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24393 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24399 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24407 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24419 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24621 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24624 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24627 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24628 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24629 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24655 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24662 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24674 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24683 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24703 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24726 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24732 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24736 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24755 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24793 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24837 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24871 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24873 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24874 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24880 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24882 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24894 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24907 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24919 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24930 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24949 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24962 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24984 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24991 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25003 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25008 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25053 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25081 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25096 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25133 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25201 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25412 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25437 | 14 | — | 0380-user-definitions.js |
| noteNames | 25452 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25468 | 26 | — | 0380-user-definitions.js |
| renameDef | 25498 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25507 | 1 | — | 0380-user-definitions.js |
| openDefs | 25508 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25655 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25663 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25682 | 9 | — | 0390-exchange-rates.js |
| openRates | 25691 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25725 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25735 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25736 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25745 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25756 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25766 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25810 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25830 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25841 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25854 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25867 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25868 | 28 | — | 0400-history-search-selection.js |
| selKey | 25901 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25902 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25926 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25951 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25959 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25987 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25995 | 12 | — | 0400-history-search-selection.js |
| selMore | 26007 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26080 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26085 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26097 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26098 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26114 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26123 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26148 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26173 | 12 | — | 0410-memory-keys.js |
| showMemory | 26185 | 6 | — | 0410-memory-keys.js |
| memOp | 26197 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26214 | 3 | — | 0410-memory-keys.js |
| memAdd | 26217 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26267 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26284 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26294 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26300 | 5 | — | 0420-what-is-new.js |
| closeNews | 26307 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26308 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26353 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26376 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26377 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26380 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26391 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26393 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26422 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26432 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26437 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26446 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26496 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26498 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26514 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26523 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26532 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26550 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26572 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26590 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26599 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26616 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26619 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26625 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26634 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26644 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26655 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26678 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26699 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26700 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26714 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26720 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26726 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26741 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26845 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26852 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26880 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26886 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26895 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26902 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26911 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26916 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26921 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26922 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26923 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26932 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26937 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26948 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26955 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26979 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26982 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26999 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27030 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27037 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27040 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27043 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27047 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27058 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27077 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27292 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27310 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27312 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27320 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27323 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27332 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27339 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27346 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27374 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27375 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27379 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27391 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27405 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27467 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27500 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27589 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27602 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27635 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27698 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27700 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27736 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27743 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27745 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27746 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27748 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27748 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27749 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27751 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27753 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27754 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27757 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27761 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27761 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27763 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27764 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27765 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27767 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27769 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27782 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27788 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27791 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27792 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27796 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27857 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27867 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27877 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27980 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28055 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28105 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28178 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28218 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28223 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28229 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28287 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28294 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28296 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28316 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28317 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28318 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28320 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28323 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28324 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28370 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28385 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28389 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28395 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28401 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28447 | 1 | — | 0450-conversion.js |
| fuelFrom | 28448 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28451 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28470 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28472 | 5 | — | 0460-statistics-1.js |
| statNum | 28478 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28493 | 5 | — | 0460-statistics-1.js |
| statVal | 28502 | 4 | — | 0460-statistics-1.js |
| statPlain | 28514 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28525 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28537 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28549 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28562 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28569 | 4 | — | 0460-statistics-1.js |
| statMedian | 28579 | 1 | — | 0460-statistics-1.js |
| statSum | 28583 | 5 | — | 0460-statistics-1.js |
| statOne | 28589 | 17 | — | 0460-statistics-1.js |
| allSame | 28609 | 1 | — | 0460-statistics-1.js |
| statLine | 28612 | 17 | — | 0460-statistics-1.js |
| statR2 | 28631 | 10 | — | 0460-statistics-1.js |
| statModels | 28642 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28761 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28771 | 14 | — | 0460-statistics-1.js |
| slipKey | 28813 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28815 | 155 | — | 0460-statistics-1.js |
| importDecode | 28985 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29002 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29023 | 7 | — | 0460-statistics-1.js |
| importParse | 29031 | 33 | — | 0460-statistics-1.js |
| importFailText | 29064 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29075 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29090 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29165 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29189 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29195 | 2 | — | 0460-statistics-1.js |
| noteWord | 29198 | 1 | — | 0460-statistics-1.js |
| noteUses | 29200 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29214 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29877 | 9 | — | 0460-statistics-1.js |
| DISTS | 29887 | 7 | — | 0460-statistics-1.js |
| distCheck | 29896 | 7 | — | 0460-statistics-1.js |
| distPdf | 29904 | 14 | — | 0460-statistics-1.js |
| distMoments | 29939 | 7 | — | 0470-statistics-2.js |
| distRange | 29946 | 8 | — | 0470-statistics-2.js |
| distExpr | 29960 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29977 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30020 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30048 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30064 | 8 | — | 0470-statistics-2.js |
| tickNum | 30072 | 1 | — | 0470-statistics-2.js |
| binStep | 30076 | 10 | — | 0470-statistics-2.js |
| statPoly | 30087 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30108 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30110 | 1 | — | 0470-statistics-2.js |
| statsNow | 30116 | 1 | — | 0470-statistics-2.js |
| statsWith | 30123 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30135 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30158 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30172 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30909 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31274 | 1 | — | 0480-tools-1.js |
| toolMatches | 31275 | 6 | — | 0480-tools-1.js |
| toolTexts | 31286 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31299 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31308 | 4 | — | 0480-tools-1.js |
| toolMoment | 31317 | 1 | — | 0480-tools-1.js |
| toolCopy | 31318 | 1 | — | 0480-tools-1.js |
| toolKeep | 31319 | 1 | — | 0480-tools-1.js |
| toolMemo | 31321 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31322 | 1 | — | 0480-tools-1.js |
| itApi | 31323 | 8 | — | 0480-tools-1.js |
| loadCAD | 31332 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31338 | 4 | — | 0480-tools-1.js |
| cadApi | 31342 | 12 | — | 0480-tools-1.js |
| openCAD | 31354 | 4 | — | 0480-tools-1.js |
| pickCad | 31360 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31385 | 8 | — | 0480-tools-1.js |
| cadArrived | 31393 | 26 | — | 0480-tools-1.js |
| loadAR | 31420 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31423 | 4 | — | 0480-tools-1.js |
| arApi | 31429 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31436 | 3 | — | 0480-tools-1.js |
| loadTech | 31442 | 4 | — | 0480-tools-1.js |
| jsonOf | 31446 | 1 | — | 0480-tools-1.js |
| techApi | 31447 | 23 | — | 0480-tools-1.js |
| openTech | 31470 | 3 | — | 0480-tools-1.js |
| addToolLine | 31475 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31488 | 1 | — | 0480-tools-1.js |
| itKindOf | 31493 | 15 | — | 0480-tools-1.js |
| itWork | 31508 | 4 | — | 0480-tools-1.js |
| itPreview | 31513 | 8 | — | 0480-tools-1.js |
| itCommit | 31522 | 8 | — | 0480-tools-1.js |
| updateItBand | 31533 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31549 | 3 | — | 0480-tools-1.js |
| useTool | 31552 | 11 | — | 0480-tools-1.js |
| toolRow | 31563 | 5 | — | 0480-tools-1.js |
| openTools | 31568 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31611 | 2 | — | 0480-tools-1.js |
| PV | 31614 | 23 | — | 0480-tools-1.js |
| PHYS | 31639 | 144 | — | 0480-tools-1.js |
| sigDigits | 31784 | 8 | — | 0480-tools-1.js |
| sigRound | 31794 | 13 | — | 0480-tools-1.js |
| unitShow | 31808 | 1 | — | 0480-tools-1.js |
| supNum | 31809 | 1 | — | 0480-tools-1.js |
| unitDim | 31812 | 8 | — | 0480-tools-1.js |
| physValue | 31822 | 11 | — | 0480-tools-1.js |
| physParse | 31834 | 6 | — | 0480-tools-1.js |
| physSolve | 31841 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31881 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32080 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32081 | 1 | — | 0480-tools-1.js |
| prRng | 32084 | 5 | — | 0480-tools-1.js |
| prGcd | 32089 | 1 | — | 0480-tools-1.js |
| prQ | 32090 | 1 | — | 0480-tools-1.js |
| prQtext | 32091 | 1 | — | 0480-tools-1.js |
| prPoly | 32094 | 9 | — | 0480-tools-1.js |
| prMake | 32104 | 75 | — | 0480-tools-1.js |
| prSteps | 32180 | 1 | — | 0480-tools-1.js |
| prAsk | 32181 | 6 | — | 0480-tools-1.js |
| prAnswer | 32188 | 8 | — | 0480-tools-1.js |
| prParts | 32197 | 7 | — | 0480-tools-1.js |
| prJudge | 32205 | 23 | — | 0480-tools-1.js |
| prHint | 32229 | 11 | — | 0480-tools-1.js |
| prRedo | 32240 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32241 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32242 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32246 | 2 | — | 0480-tools-1.js |
| prIsIT | 32248 | 1 | — | 0480-tools-1.js |
| prSub | 32249 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32250 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32251 | 76 | — | 0480-tools-1.js |
| prAskIT | 32327 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32353 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32365 | 18 | — | 0480-tools-1.js |
| prHintIT | 32384 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32412 | 32 | — | 0480-tools-1.js |
| itGoName | 32560 | 6 | — | 0490-tools-2.js |
| itGo | 32566 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32571 | 23 | — | 0490-tools-2.js |
| openITIndex | 32594 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32608 | 13 | — | 0490-tools-2.js |
| prPrint | 32621 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32631 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32741 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32825 | 1 | — | 0490-tools-2.js |
| cardOf | 32834 | 1 | — | 0490-tools-2.js |
| levelName | 32835 | 1 | — | 0490-tools-2.js |
| openLearn | 32836 | 30 | — | 0490-tools-2.js |
| cardGraph | 32867 | 34 | — | 0490-tools-2.js |
| cardExample | 32904 | 18 | — | 0490-tools-2.js |
| cardSection | 32922 | 1 | — | 0490-tools-2.js |
| symLearned | 32939 | 1 | — | 0490-tools-2.js |
| symDictInto | 32940 | 26 | — | 0490-tools-2.js |
| symExample | 32968 | 5 | — | 0490-tools-2.js |
| symSlider | 32974 | 25 | — | 0490-tools-2.js |
| openSymCard | 33000 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33027 | 33 | — | 0490-tools-2.js |
| openCard | 33061 | 34 | — | 0490-tools-2.js |
| autoArgs | 33096 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33106 | 27 | — | 0490-tools-2.js |
| keyWhere | 33137 | 8 | — | 0490-tools-2.js |
| howShown | 33145 | 1 | — | 0490-tools-2.js |
| howGo | 33146 | 1 | — | 0490-tools-2.js |
| howRow | 33147 | 9 | — | 0490-tools-2.js |
| cardForLine | 33157 | 24 | — | 0490-tools-2.js |
| cardKeys | 33182 | 1 | — | 0490-tools-2.js |
| cardHow | 33187 | 7 | — | 0490-tools-2.js |
| lsE | 33195 | 1 | — | 0490-tools-2.js |
| lsS | 33196 | 1 | — | 0490-tools-2.js |
| lessonFill | 33207 | 10 | — | 0490-tools-2.js |
| prHow | 33218 | 1 | — | 0490-tools-2.js |
| unitSheet | 33221 | 10 | — | 0490-tools-2.js |
| newestLine | 33234 | 1 | — | 0490-tools-2.js |
| openToolId | 33235 | 1 | — | 0490-tools-2.js |
| open3dTry | 33236 | 7 | — | 0490-tools-2.js |
| needLine | 33243 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33244 | 36 | — | 0490-tools-2.js |
| openAppCard | 33280 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33299 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33304 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33312 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33324 | 8 | — | 0500-lists.js |
| openLists | 33332 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33342 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33401 | 2 | — | 0510-result-actions.js |
| copyActs | 33403 | 1 | — | 0510-result-actions.js |
| valueSheet | 33404 | 6 | — | 0510-result-actions.js |
| resultSheet | 33412 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33426 | 7 | — | 0510-result-actions.js |
| keepResult | 33438 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33605 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33807 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33843 | 10 | — | 0520-settings.js |
| fitBar | 33859 | 8 | — | 0520-settings.js |
| fitEntry | 33877 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33893 | 10 | — | 0520-settings.js |
| precisionSheet | 33904 | 14 | — | 0520-settings.js |
| cycle | 33918 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33944 | 5 | — | 0530-about.js |
| shareApp | 33950 | 6 | — | 0530-about.js |
| sendFeedback | 33958 | 9 | — | 0530-about.js |
| openAbout | 33967 | 51 | — | 0530-about.js |
| loadLicenses | 34019 | 10 | — | 0530-about.js |
| openLicenses | 34029 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34059 | 1 | — | 0540-pro.js |
| proPrompt | 34065 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34102 | 5 | — | 0540-pro.js |
| openTerms | 34110 | 1 | — | 0540-pro.js |
| cautionLine | 34116 | 4 | — | 0540-pro.js |
| joinSentences | 34121 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34126 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34138 | 1 | — | 0540-pro.js |
| PRO_LINE | 34140 | 24 | — | 0540-pro.js |
| PRO_INFO | 34165 | 32 | — | 0540-pro.js |
| proFeatures | 34201 | 7 | — | 0540-pro.js |
| proIco | 34231 | 6 | — | 0540-pro.js |
| freeFeatures | 34238 | 6 | — | 0540-pro.js |
| openPro | 34244 | 7 | — | 0540-pro.js |
| proStrip | 34255 | 18 | — | 0540-pro.js |
| fillPro | 34273 | 78 | — | 0540-pro.js |
| buyPro | 34351 | 4 | — | 0540-pro.js |
| restorePro | 34355 | 5 | — | 0540-pro.js |
| proChanged | 34361 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34377 | 30 | — | 0550-export.js |
| plainNumber | 34412 | 4 | — | 0550-export.js |
| clearHistImport | 34424 | 4 | histImport | 0550-export.js |
| importHistory | 34428 | 6 | histImport | 0550-export.js |
| csvContext | 34449 | 6 | — | 0550-export.js |
| readContext | 34455 | 13 | — | 0550-export.js |
| mapSnapshot | 34468 | 1 | — | 0550-export.js |
| fitFormOk | 34473 | 1 | — | 0550-export.js |
| histArith | 34479 | 28 | — | 0550-export.js |
| histValueOk | 34507 | 1 | — | 0550-export.js |
| histDec | 34515 | 1 | — | 0550-export.js |
| histKindCell | 34523 | 1 | — | 0550-export.js |
| histValueCell | 34530 | 1 | — | 0550-export.js |
| histSolFits | 34533 | 9 | — | 0550-export.js |
| histValueFits | 34545 | 21 | — | 0550-export.js |
| histToolFromFile | 34570 | 15 | — | 0550-export.js |
| histKeyExpr | 34586 | 1 | — | 0550-export.js |
| histFromComma | 34588 | 7 | — | 0550-export.js |
| histFromFile | 34599 | 6 | — | 0550-export.js |
| histExprFromFile | 34608 | 4 | — | 0550-export.js |
| histMinute | 34614 | 1 | — | 0550-export.js |
| histFileSame | 34627 | 23 | — | 0550-export.js |
| histAnswerKey | 34653 | 6 | — | 0550-export.js |
| histSameLine | 34662 | 2 | — | 0550-export.js |
| renumberRead | 34668 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34683 | 6 | — | 0550-export.js |
| parseHistoryFile | 34690 | 91 | — | 0550-export.js |
| histCsvKey | 34806 | 1 | — | 0550-export.js |
| readHistoryFile | 34815 | 85 | histPinned | 0550-export.js |
| historyFileText | 34904 | 1 | — | 0550-export.js |
| exportHistory | 34907 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34938 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34943 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34951 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34961 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34967 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34976 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34994 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35024 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35047 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35054 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35089 | 7 | — | 0570-back-pause.js |
| resetKeys | 35100 | 5 | — | 0570-back-pause.js |
| resetSheet | 35105 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35130 | 12 | — | 0570-back-pause.js |
| undoReady | 35144 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35148 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35150 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35153 | 7 | — | 0570-back-pause.js |
| resetAll | 35160 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35190 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35196 | 10 | — | 0570-back-pause.js |
| resetUndo | 35206 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35266 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35275 | 4 | — | 0570-back-pause.js |
| plainObj | 35279 | 1 | — | 0570-back-pause.js |
| keptInner | 35281 | 1 | — | 0570-back-pause.js |
| nameOk | 35283 | 1 | — | 0570-back-pause.js |
| textOk | 35284 | 1 | — | 0570-back-pause.js |
| defVarOk | 35285 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35286 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35289 | 2 | — | 0570-back-pause.js |
| backupValue | 35292 | 53 | — | 0570-back-pause.js |
| backupCheck | 35348 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35397 | 4 | — | 0570-back-pause.js |
| utf8Size | 35422 | 10 | — | 0570-back-pause.js |
| megabytes | 35432 | 1 | — | 0570-back-pause.js |
| groupedInt | 35433 | 1 | — | 0570-back-pause.js |
| backupOver | 35435 | 35 | — | 0570-back-pause.js |
| backupData | 35471 | 23 | — | 0570-back-pause.js |
| backupExport | 35494 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35531 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35545 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35563 | 13 | — | 0570-back-pause.js |
| backupArrived | 35577 | 7 | — | 0570-back-pause.js |
| backupSheet | 35585 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35615 | 12 | — | 0570-back-pause.js |
| backupApply | 35627 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35675 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35676 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35709 | 3 | — | 0580-boot.js |
| activeSkin | 35712 | 1 | — | 0580-boot.js |
| skinFace | 35714 | 6 | — | 0580-boot.js |
| openSettingAt | 35721 | 8 | — | 0580-boot.js |
| openThemes | 35730 | 5 | — | 0580-boot.js |
| closeSkinTip | 35740 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35741 | 21 | skinTip | 0580-boot.js |
| tellBars | 35765 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35775 | 7 | — | 0580-boot.js |
| addKeyHint | 35783 | 4 | — | 0580-boot.js |
| syncKeyHints | 35787 | 6 | — | 0580-boot.js |
| fitKeyHints | 35795 | 13 | — | 0580-boot.js |
| applyTheme | 35809 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35840 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35864 | 20 | — | 0580-boot.js |
| chooseLanguage | 35887 | 5 | — | 0580-boot.js |
| langAutoLabel | 35893 | 5 | — | 0580-boot.js |
| langAutoNote | 35898 | 1 | — | 0580-boot.js |
| setLanguage | 35899 | 25 | — | 0580-boot.js |
| boot | 35948 | 28 | — | 0580-boot.js |
| startupMark | 35981 | 8 | — | 0580-boot.js |
| startEngine | 35989 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
