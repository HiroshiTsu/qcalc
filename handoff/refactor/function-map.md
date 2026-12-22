# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,692、ページの関数の一番上の関数 1,598、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22870 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30678 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29707 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24256 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5206 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22614 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27565 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25684 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34187 | 205 | settings | 0520-settings.js |
| openPlot | 13502 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16420 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24901 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21700 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32436 | 193 | tools | 0480-tools-1.js |
| openWhole | 8940 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19014 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31416 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20693 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19780 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16643 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21492 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29307 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11269 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25993 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32190 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17208 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16165 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15919 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14204 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21166 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11431 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1672 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2663 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27799 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1546 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10692 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1679 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2169 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2404 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26166 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8074 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2628 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26294 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29580 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1676 | 46 | 2 | keepLine, releaseKept |
| histSel | 1654 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1681 | 7 | 2 | liveCell, liveCellOff |
| page | 1963 | 7 | 2 | setPage, settingsChanged |
| sugData | 12345 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36320 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1654 | 4 | 2 | closeNews, showNews |
| memory | 1656 | 4 | 2 | memAdd, memOp |
| fromBand | 1682 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 536 | 3 | 2 | ansAgain, ansBack |
| committing | 5183 | 3 | 2 | commit, commitWork |
| stopping | 5183 | 3 | 2 | commit, commitWork |
| skinTip | 36385 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1654 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1681 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1752 | 2 | 2 | autoFold, foldKeys |
| refitT | 737 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 818 | 1 | 2 | openSettings, saveSettings |
| livePending | 1680 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5183 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11804 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12345 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35007 | 1 | 2 | clearHistImport, importHistory |
| S | 786 | 79 | 1 | openSettings |
| NF | 857 | 45 | 1 | applyNumFmt |
| commaMode | 857 | 35 | 1 | applyNumFmt |
| engineReady | 3223 | 11 | 1 | startEngine |
| ansNos | 1563 | 8 | 1 | setAnsNos |
| PRO | 1113 | 6 | 1 | proChanged |
| keysFolded | 2213 | 6 | 1 | foldKeys |
| dualKeys | 2169 | 5 | 1 | applyDualKeys |
| histTouching | 1695 | 4 | 1 | histTouchEnd |
| rpnKeys | 2122 | 4 | 1 | buildKeypad |
| digitsSeen | 27009 | 4 | 1 | digitsMark |
| histReveal | 1685 | 3 | 1 | revealHistLine |
| pinch | 1812 | 3 | 1 | bindPinch |
| engineName | 34520 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 546 | 2 | 1 | setAnsFromPage |
| liveRes | 1680 | 2 | 1 | showPreview |
| progEl | 2341 | 2 | 1 | progBand |
| previewTimer | 3223 | 2 | 1 | exprChanged |
| busyTimer | 5183 | 2 | 1 | commitWork |
| flashTimer | 5480 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 737 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 552 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 715 | 1 | — | 0040-settings.js |
| clampText | 716 | 1 | — | 0040-settings.js |
| textFactor | 717 | 1 | — | 0040-settings.js |
| textScale | 718 | 1 | — | 0040-settings.js |
| histScale | 719 | 1 | — | 0040-settings.js |
| wrapMode | 727 | 1 | — | 0040-settings.js |
| wrapChars | 728 | 1 | — | 0040-settings.js |
| applyWrap | 729 | 5 | — | 0040-settings.js |
| applyTextSize | 738 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 754 | 5 | refitT | 0040-settings.js |
| setTextFactor | 761 | 8 | — | 0040-settings.js |
| saveSettings | 819 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 839 | 4 | — | 0050-number-format.js |
| localeFormat | 846 | 11 | — | 0050-number-format.js |
| groupLike | 864 | 14 | — | 0050-number-format.js |
| applyNumFmt | 879 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 909 | 13 | — | 0050-number-format.js |
| isDigit | 922 | 1 | — | 0050-number-format.js |
| ungroupDots | 928 | 4 | — | 0050-number-format.js |
| toInternal | 932 | 10 | — | 0050-number-format.js |
| toDisplay | 943 | 8 | — | 0050-number-format.js |
| mathSource | 967 | 13 | — | 0050-number-format.js |
| commaMath | 981 | 17 | — | 0050-number-format.js |
| decSign | 999 | 1 | — | 0050-number-format.js |
| digitSpaces | 1011 | 22 | — | 0050-number-format.js |
| groupedRun | 1036 | 11 | — | 0050-number-format.js |
| inverseProblem | 1050 | 7 | — | 0050-number-format.js |
| treeProblem | 1059 | 9 | — | 0050-number-format.js |
| formatProblem | 1068 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1114 | 8 | — | 0060-pro.js |
| proOffered | 1122 | 1 | — | 0060-pro.js |
| hasPro | 1123 | 1 | — | 0060-pro.js |
| proGate | 1194 | 6 | — | 0060-pro.js |
| maxPrecision | 1200 | 1 | — | 0060-pro.js |
| try3dLeft | 1210 | 4 | — | 0060-pro.js |
| can3d | 1214 | 1 | — | 0060-pro.js |
| may3d | 1216 | 1 | — | 0060-pro.js |
| open3dOk | 1218 | 6 | — | 0060-pro.js |
| startTry3d | 1224 | 6 | — | 0060-pro.js |
| endTry3d | 1231 | 7 | — | 0060-pro.js |
| showTry3d | 1238 | 1 | — | 0060-pro.js |
| trycadLeft | 1243 | 1 | — | 0060-pro.js |
| trycadMark | 1247 | 1 | — | 0060-pro.js |
| trycadWasOn | 1248 | 1 | — | 0060-pro.js |
| cadOk | 1249 | 12 | — | 0060-pro.js |
| endTrycad | 1261 | 6 | — | 0060-pro.js |
| left3d | 1269 | 6 | — | 0060-pro.js |
| reviewApi | 1299 | 4 | — | 0060-pro.js |
| reviewRec | 1303 | 1 | — | 0060-pro.js |
| installTime | 1311 | 6 | — | 0060-pro.js |
| reviewWhy | 1318 | 22 | — | 0060-pro.js |
| reviewMoment | 1341 | 6 | — | 0060-pro.js |
| askReview | 1347 | 6 | — | 0060-pro.js |
| reviewNote | 1353 | 1 | — | 0060-pro.js |
| noteUse | 1359 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1364 | 9 | — | 0060-pro.js |
| reviewDone | 1374 | 7 | — | 0060-pro.js |
| decimalsOnly | 1388 | 1 | — | 0060-pro.js |
| optsFor | 1389 | 4 | — | 0060-pro.js |
| addNotes | 1396 | 4 | — | 0060-pro.js |
| exactBeside | 1403 | 4 | — | 0060-pro.js |
| plainerForms | 1407 | 16 | — | 0060-pro.js |
| engineOpts | 1423 | 7 | — | 0060-pro.js |
| timeLimit | 1453 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1471 | 14 | — | 0070-history.js |
| histLineCheck | 1511 | 16 | — | 0070-history.js |
| validAnsNo | 1527 | 1 | — | 0070-history.js |
| histNoOf | 1545 | 1 | — | 0070-history.js |
| numberLines | 1548 | 6 | histNo | 0070-history.js |
| ansSkip | 1562 | 1 | — | 0070-history.js |
| setAnsNos | 1571 | 4 | ansNos | 0070-history.js |
| ansOf | 1577 | 13 | — | 0070-history.js |
| ansFollowHistory | 1592 | 12 | — | 0070-history.js |
| ansNowIndex | 1605 | 6 | — | 0070-history.js |
| toAsk | 1626 | 1 | — | 0070-history.js |
| askUses | 1627 | 16 | — | 0070-history.js |
| saveHistoryNow | 1644 | 1 | — | 0070-history.js |
| trimHistory | 1647 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1706 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1712 | 1 | — | 0080-elements-1.js |
| histUser | 1713 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1714 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1740 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1755 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1766 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1788 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1794 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1813 | 1 | — | 0080-elements-1.js |
| pinchApply | 1816 | 9 | — | 0080-elements-1.js |
| freezeLong | 1829 | 9 | — | 0080-elements-1.js |
| thawLong | 1838 | 1 | — | 0080-elements-1.js |
| bindPinch | 1839 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1949 | 1 | — | 0080-elements-1.js |
| makeKey | 1988 | 44 | — | 0080-elements-1.js |
| bindPress | 2035 | 26 | — | 0080-elements-1.js |
| openVarPop | 2064 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2078 | 1 | — | 0080-elements-1.js |
| symPage | 2082 | 23 | — | 0080-elements-1.js |
| symFields | 2106 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2123 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2171 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2194 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2195 | 12 | — | 0080-elements-1.js |
| foldKeys | 2214 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2230 | 35 | — | 0080-elements-1.js |
| setPage | 2265 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2278 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2291 | 9 | — | 0080-elements-1.js |
| progOn | 2311 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2312 | 4 | — | 0080-elements-1.js |
| progType | 2317 | 7 | — | 0080-elements-1.js |
| progInt | 2325 | 5 | — | 0080-elements-1.js |
| progParts | 2330 | 11 | — | 0080-elements-1.js |
| progBand | 2342 | 10 | progEl | 0080-elements-1.js |
| progSave | 2352 | 1 | — | 0080-elements-1.js |
| rpnClean | 2368 | 9 | — | 0080-elements-1.js |
| rpnItem | 2378 | 8 | — | 0080-elements-1.js |
| rpnLine | 2387 | 1 | — | 0080-elements-1.js |
| rpnFill | 2389 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2396 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2403 | 1 | — | 0080-elements-1.js |
| rpnSave | 2405 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2406 | 1 | — | 0080-elements-1.js |
| rpnKey | 2410 | 7 | — | 0080-elements-1.js |
| rpnArg | 2420 | 14 | — | 0080-elements-1.js |
| rpnWork | 2437 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2447 | 1 | — | 0080-elements-1.js |
| rpnTake | 2448 | 15 | — | 0080-elements-1.js |
| rpnOp | 2463 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2488 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2499 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2510 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2516 | 7 | — | 0080-elements-1.js |
| rpnShown | 2527 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2540 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2571 | 6 | — | 0080-elements-1.js |
| progRefresh | 2578 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2583 | 37 | — | 0080-elements-1.js |
| offerUndo | 2629 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2634 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2652 | 8 | — | 0080-elements-1.js |
| tgt | 2664 | 1 | — | 0080-elements-1.js |
| targetChanged | 2665 | 1 | — | 0080-elements-1.js |
| boxSelected | 2667 | 1 | — | 0080-elements-1.js |
| insert | 2668 | 32 | — | 0080-elements-1.js |
| naturalKey | 2705 | 17 | — | 0080-elements-1.js |
| naturalMove | 2724 | 11 | — | 0080-elements-1.js |
| mlOn | 2742 | 1 | — | 0080-elements-1.js |
| mlSetup | 2753 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2782 | 1 | — | 0080-elements-1.js |
| mlFromField | 2785 | 12 | — | 0080-elements-1.js |
| mlChanged | 2798 | 12 | — | 0080-elements-1.js |
| mlWords | 2811 | 5 | — | 0080-elements-1.js |
| mlTeX | 2821 | 15 | — | 0080-elements-1.js |
| mlInsert | 2837 | 11 | — | 0080-elements-1.js |
| mlAction | 2849 | 9 | — | 0080-elements-1.js |
| action | 2858 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2948 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3066 | 14 | — | 0080-elements-1.js |
| autosize | 3080 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3102 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3109 | 15 | — | 0080-elements-1.js |
| revealX | 3124 | 15 | — | 0080-elements-1.js |
| focusExpr | 3139 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3157 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3190 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3206 | 7 | — | 0090-elements-2.js |
| normalizeField | 3213 | 7 | — | 0090-elements-2.js |
| noteField | 3230 | 9 | — | 0090-elements-2.js |
| stepField | 3239 | 13 | — | 0090-elements-2.js |
| syncTyping | 3254 | 1 | — | 0090-elements-2.js |
| exprChanged | 3255 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3276 | 1 | — | 0090-elements-2.js |
| updateMathView | 3280 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3310 | 8 | — | 0090-elements-2.js |
| mathMarks | 3321 | 9 | — | 0090-elements-2.js |
| naturalSource | 3333 | 8 | — | 0090-elements-2.js |
| revealAt | 3341 | 10 | — | 0090-elements-2.js |
| revealIn | 3352 | 5 | — | 0090-elements-2.js |
| inputNotes | 3392 | 82 | — | 0090-elements-2.js |
| withNotes | 3475 | 10 | — | 0090-elements-2.js |
| previewFor | 3487 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3514 | 9 | — | 0090-elements-2.js |
| previewRefs | 3526 | 9 | — | 0090-elements-2.js |
| runPreview | 3535 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3571 | 16 | — | 0090-elements-2.js |
| shownText | 3588 | 6 | — | 0090-elements-2.js |
| displayResult | 3594 | 6 | — | 0090-elements-2.js |
| copyResultText | 3602 | 5 | — | 0090-elements-2.js |
| latexOf | 3610 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3644 | 20 | — | 0090-elements-2.js |
| ungroupText | 3666 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3672 | 4 | — | 0090-elements-2.js |
| resultText | 3676 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3687 | 40 | — | 0090-elements-2.js |
| supText | 3740 | 1 | — | 0090-elements-2.js |
| topApprox | 3742 | 13 | — | 0090-elements-2.js |
| resultLines | 3756 | 7 | — | 0090-elements-2.js |
| hasUnits | 3764 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3770 | 7 | — | 0090-elements-2.js |
| numberNodes | 3780 | 41 | — | 0090-elements-2.js |
| plainInto | 3822 | 14 | — | 0090-elements-2.js |
| groupText | 3842 | 14 | — | 0090-elements-2.js |
| mathWords | 3860 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3924 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3955 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3992 | 7 | — | 0090-elements-2.js |
| showResult | 3999 | 20 | — | 0090-elements-2.js |
| showReply | 4019 | 1 | — | 0090-elements-2.js |
| fitLines | 4022 | 27 | — | 0090-elements-2.js |
| isMathWord | 4052 | 1 | — | 0090-elements-2.js |
| mathResult | 4055 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4196 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4197 | 6 | — | 0090-elements-2.js |
| endsOpen | 4204 | 1 | — | 0090-elements-2.js |
| localMessage | 4205 | 13 | — | 0090-elements-2.js |
| sayable | 4226 | 1 | — | 0090-elements-2.js |
| POLE | 4227 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4228 | 1 | — | 0090-elements-2.js |
| typedCall | 4230 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4241 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4254 | 1 | — | 0100-giac-1.js |
| casKind | 4255 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4274 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4286 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4296 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4306 | 10 | — | 0100-giac-1.js |
| casHint | 4317 | 13 | — | 0100-giac-1.js |
| casLoad | 4333 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4337 | 9 | — | 0100-giac-1.js |
| casFailText | 4348 | 1 | — | 0100-giac-1.js |
| casPlain | 4355 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4356 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4361 | 6 | — | 0100-giac-1.js |
| casSame | 4369 | 5 | — | 0100-giac-1.js |
| casNum | 4390 | 6 | — | 0100-giac-1.js |
| casClose | 4398 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4403 | 1 | — | 0100-giac-1.js |
| listOf | 4404 | 1 | — | 0100-giac-1.js |
| casCheck | 4405 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4513 | 5 | — | 0100-giac-1.js |
| casDefinite | 4523 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4575 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4607 | 23 | — | 0100-giac-1.js |
| topSplit | 4631 | 9 | — | 0100-giac-1.js |
| casAngled | 4646 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4652 | 12 | — | 0100-giac-1.js |
| casTry | 4664 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4799 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4818 | 68 | — | 0100-giac-1.js |
| topArgs | 4887 | 10 | — | 0100-giac-1.js |
| orderNote | 4901 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4904 | 1 | — | 0100-giac-1.js |
| engineForm | 4905 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4906 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4907 | 44 | — | 0100-giac-1.js |
| exactAgain | 4962 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4973 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5010 | 15 | — | 0100-giac-1.js |
| quantityName | 5025 | 1 | — | 0100-giac-1.js |
| dimText | 5027 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5039 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5044 | 25 | — | 0100-giac-1.js |
| showPreview | 5077 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5089 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5090 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5091 | 36 | — | 0100-giac-1.js |
| inchHint | 5130 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5141 | 1 | — | 0100-giac-1.js |
| symbolNote | 5144 | 20 | — | 0100-giac-1.js |
| inchNote | 5164 | 11 | — | 0100-giac-1.js |
| cutMessage | 5176 | 6 | — | 0100-giac-1.js |
| commit | 5194 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5206 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5474 | 1 | — | 0100-giac-1.js |
| keptStale | 5475 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5477 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5481 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5488 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5532 | 19 | — | 0100-giac-1.js |
| releaseKept | 5553 | 31 | kept | 0100-giac-1.js |
| keptCut | 5590 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5638 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5662 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5672 | 16 | — | 0100-giac-1.js |
| definitionMade | 5688 | 30 | — | 0100-giac-1.js |
| setInput | 5718 | 8 | — | 0100-giac-1.js |
| hasAns | 5732 | 1 | — | 0110-giac-2.js |
| ansResolved | 5733 | 13 | — | 0110-giac-2.js |
| ansAgain | 5751 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5775 | 7 | — | 0110-giac-2.js |
| announce | 5806 | 7 | — | 0110-giac-2.js |
| formBoxes | 5839 | 1 | — | 0110-giac-2.js |
| cfRow | 5841 | 1 | — | 0110-giac-2.js |
| cfCol | 5842 | 1 | — | 0110-giac-2.js |
| cfOp | 5843 | 1 | — | 0110-giac-2.js |
| cfBig | 5844 | 1 | — | 0110-giac-2.js |
| cfT | 5845 | 1 | — | 0110-giac-2.js |
| cfLbl | 5846 | 1 | — | 0110-giac-2.js |
| textWidth | 5946 | 1 | — | 0110-giac-2.js |
| cfTeX | 5948 | 1 | — | 0110-giac-2.js |
| renderTeX | 5949 | 4 | — | 0110-giac-2.js |
| scanBox | 5957 | 11 | — | 0110-giac-2.js |
| boxText | 5969 | 5 | — | 0110-giac-2.js |
| isName | 5974 | 1 | — | 0110-giac-2.js |
| asUnknown | 5977 | 5 | — | 0110-giac-2.js |
| formUnknown | 5985 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5987 | 9 | — | 0110-giac-2.js |
| formVar | 5997 | 5 | — | 0110-giac-2.js |
| formValue | 6002 | 10 | — | 0110-giac-2.js |
| eqNames | 6013 | 4 | — | 0110-giac-2.js |
| countEq | 6017 | 1 | — | 0110-giac-2.js |
| formProblems | 6019 | 36 | — | 0110-giac-2.js |
| formMissing | 6056 | 9 | — | 0110-giac-2.js |
| openForm | 6066 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6189 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6251 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6275 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6325 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6329 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6364 | 7 | — | 0110-giac-2.js |
| showCellPos | 6371 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6376 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6404 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6414 | 1 | — | 0110-giac-2.js |
| buildEquations | 6415 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6449 | 2 | — | 0110-giac-2.js |
| removeEquation | 6451 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6462 | 6 | — | 0110-giac-2.js |
| eqSide | 6469 | 5 | — | 0110-giac-2.js |
| solveExpr | 6474 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6488 | 4 | — | 0110-giac-2.js |
| closeForm | 6492 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6504 | 4 | — | 0110-giac-2.js |
| focusBox | 6511 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6520 | 11 | — | 0110-giac-2.js |
| formEnter | 6534 | 17 | — | 0110-giac-2.js |
| formChanged | 6551 | 67 | — | 0110-giac-2.js |
| revealResult | 6622 | 14 | — | 0110-giac-2.js |
| formInsert | 6637 | 17 | — | 0110-giac-2.js |
| formCalculate | 6654 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6687 | 8 | — | 0110-giac-2.js |
| formRestore | 6695 | 8 | — | 0110-giac-2.js |
| formRemember | 6704 | 19 | — | 0110-giac-2.js |
| keepDraft | 6726 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6731 | 5 | — | 0110-giac-2.js |
| formStep | 6737 | 14 | — | 0110-giac-2.js |
| formClear | 6751 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6762 | 23 | — | 0110-giac-2.js |
| matrixCells | 6786 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6796 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6809 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6826 | 11 | — | 0110-giac-2.js |
| pasteValue | 6839 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6847 | 10 | — | 0110-giac-2.js |
| pastedValues | 6858 | 12 | — | 0110-giac-2.js |
| pasteText | 6872 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6878 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6945 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6954 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6983 | 27 | — | 0110-giac-2.js |
| parseBlock | 7010 | 17 | — | 0110-giac-2.js |
| formPaste | 7027 | 42 | — | 0110-giac-2.js |
| splitTop | 7071 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7082 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7125 | 8 | — | 0110-giac-2.js |
| hasX | 7139 | 1 | — | 0110-giac-2.js |
| r6 | 7140 | 1 | — | 0110-giac-2.js |
| eqVars | 7141 | 4 | — | 0110-giac-2.js |
| formGraphable | 7145 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7165 | 11 | — | 0110-giac-2.js |
| around | 7176 | 1 | — | 0110-giac-2.js |
| pairText | 7177 | 1 | — | 0110-giac-2.js |
| formGraph | 7178 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7262 | 11 | — | 0120-giac-3.js |
| plotSystem | 7274 | 15 | — | 0120-giac-3.js |
| matrixRows | 7300 | 15 | — | 0120-giac-3.js |
| graphRoute | 7315 | 32 | — | 0120-giac-3.js |
| graphOf | 7347 | 23 | — | 0120-giac-3.js |
| graphLabel | 7371 | 2 | — | 0120-giac-3.js |
| plottable | 7378 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7387 | 1 | — | 0120-giac-3.js |
| beforeClose | 7389 | 4 | — | 0120-giac-3.js |
| selectBox | 7395 | 17 | — | 0120-giac-3.js |
| firstPart | 7414 | 5 | — | 0120-giac-3.js |
| referenceParts | 7432 | 1 | — | 0120-giac-3.js |
| referenceText | 7433 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7434 | 1 | — | 0120-giac-3.js |
| lineRefs | 7436 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7437 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7459 | 16 | — | 0120-giac-3.js |
| rowValue | 7505 | 7 | — | 0120-giac-3.js |
| insertText | 7515 | 7 | — | 0120-giac-3.js |
| wrapValue | 7522 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7536 | 7 | — | 0120-giac-3.js |
| roundHowText | 7544 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7550 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7575 | 4 | — | 0120-giac-3.js |
| halfUlp | 7580 | 6 | — | 0120-giac-3.js |
| keptValue | 7593 | 7 | — | 0120-giac-3.js |
| applyUnc | 7602 | 10 | — | 0120-giac-3.js |
| settlePM | 7616 | 1 | — | 0120-giac-3.js |
| settleUnc | 7621 | 21 | — | 0120-giac-3.js |
| pmRight | 7660 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7661 | 1 | — | 0120-giac-3.js |
| lossKind | 7662 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7677 | 1 | — | 0120-giac-3.js |
| lossFound | 7680 | 17 | — | 0120-giac-3.js |
| settleLoss | 7699 | 31 | — | 0120-giac-3.js |
| lossPreview | 7732 | 6 | — | 0120-giac-3.js |
| decParts | 7740 | 6 | — | 0120-giac-3.js |
| sigDigits | 7747 | 1 | — | 0120-giac-3.js |
| roundSig | 7749 | 12 | — | 0120-giac-3.js |
| decAgree | 7762 | 7 | — | 0120-giac-3.js |
| curPrecision | 7770 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7774 | 1 | — | 0120-giac-3.js |
| ansBack | 7790 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7808 | 1 | — | 0120-giac-3.js |
| bigGet | 7814 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7817 | 1 | — | 0120-giac-3.js |
| bigTried | 7818 | 1 | — | 0120-giac-3.js |
| hpGet | 7819 | 1 | — | 0120-giac-3.js |
| selUnc | 7823 | 5 | — | 0120-giac-3.js |
| lineUsable | 7829 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7831 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7835 | 5 | — | 0120-giac-3.js |
| refApprox | 7841 | 12 | — | 0120-giac-3.js |
| refineRefs | 7857 | 31 | — | 0120-giac-3.js |
| askExact | 7894 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7901 | 10 | — | 0120-giac-3.js |
| knowSure | 7913 | 17 | — | 0120-giac-3.js |
| sureRefs | 7931 | 1 | — | 0120-giac-3.js |
| lineAgain | 7937 | 1 | — | 0120-giac-3.js |
| bigExact | 7938 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7980 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7992 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7998 | 4 | — | 0120-giac-3.js |
| insertResult | 8003 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8041 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8050 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8052 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8058 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8059 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8067 | 1 | — | 0120-giac-3.js |
| renderHistory | 8075 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8114 | 4 | — | 0120-giac-3.js |
| drawOlder | 8118 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8133 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8137 | 12 | — | 0120-giac-3.js |
| historyItem | 8150 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8213 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8239 | 16 | — | 0120-giac-3.js |
| oneItems | 8261 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8262 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8263 | 11 | — | 0120-giac-3.js |
| oneLines | 8274 | 14 | — | 0120-giac-3.js |
| edgeFade | 8290 | 6 | — | 0120-giac-3.js |
| fadeSel | 8300 | 1 | — | 0120-giac-3.js |
| fadesIn | 8301 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8314 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8323 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8349 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8400 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8401 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8409 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8443 | 92 | — | 0120-giac-3.js |
| functionOfX | 8538 | 8 | — | 0120-giac-3.js |
| outerParens | 8547 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8566 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8625 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8635 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8645 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8658 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8662 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8674 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8687 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8690 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8710 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8716 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8717 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8724 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8753 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8754 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8758 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8778 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8893 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8940 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9129 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9194 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9226 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9247 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10359 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10371 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10394 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10397 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10401 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10418 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10422 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10423 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10435 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10446 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10508 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10547 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10676 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10718 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10725 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10726 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10739 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10740 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10741 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10747 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10773 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10781 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10847 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10889 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10898 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10907 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10916 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10926 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10940 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10956 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10961 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10973 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10974 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10976 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10979 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10986 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10998 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10999 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11001 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11010 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11025 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11036 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11037 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11054 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11070 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11085 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11099 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11100 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11102 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11149 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11167 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11175 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11196 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11197 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11208 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11221 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11255 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11269 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11423 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11432 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11450 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11459 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11480 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11486 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11507 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11513 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11523 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11538 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11570 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11575 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11614 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11643 | 17 | — | 0150-a-line-of-the.js |
| panel | 11662 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11707 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11776 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11784 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11805 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11810 | 14 | — | 0160-examples.js |
| runStarter | 11824 | 6 | nextOpts | 0160-examples.js |
| useExample | 11974 | 5 | — | 0160-examples.js |
| openExamples | 11979 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12013 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12048 | 7 | — | 0170-catalogs.js |
| catName | 12092 | 1 | — | 0170-catalogs.js |
| openCatalog | 12211 | 73 | — | 0170-catalogs.js |
| catalogRow | 12284 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12318 | 11 | — | 0170-catalogs.js |
| useItem | 12329 | 5 | — | 0170-catalogs.js |
| unitText | 12371 | 5 | — | 0170-catalogs.js |
| loadSugData | 12376 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12383 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12411 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12427 | 15 | — | 0170-catalogs.js |
| unitsIn | 12444 | 14 | — | 0170-catalogs.js |
| unitNote | 12458 | 1 | — | 0170-catalogs.js |
| conversionChips | 12474 | 13 | — | 0170-catalogs.js |
| nameChips | 12489 | 40 | — | 0170-catalogs.js |
| unitCategory | 12530 | 4 | — | 0170-catalogs.js |
| showSuggest | 12534 | 11 | — | 0170-catalogs.js |
| applySuggest | 12546 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12567 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12609 | 62 | — | 0170-catalogs.js |
| argContext | 12676 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12694 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12730 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12758 | 1 | — | 0180-plot.js |
| topParts | 12760 | 12 | — | 0180-plot.js |
| topEquals | 12773 | 9 | — | 0180-plot.js |
| lineItems | 12785 | 28 | — | 0180-plot.js |
| equal2dKey | 12817 | 1 | — | 0180-plot.js |
| equal2dFor | 12818 | 9 | — | 0180-plot.js |
| plotItems | 12827 | 7 | — | 0180-plot.js |
| itemDefines | 12837 | 1 | — | 0180-plot.js |
| boxKind | 12851 | 1 | — | 0180-plot.js |
| tRange | 12853 | 1 | — | 0180-plot.js |
| sampleCurve | 12855 | 27 | — | 0180-plot.js |
| marchCells | 12884 | 48 | — | 0180-plot.js |
| gridAxis | 12932 | 1 | — | 0180-plot.js |
| computeImplicit | 12934 | 50 | — | 0180-plot.js |
| implicitWindow | 12985 | 8 | — | 0180-plot.js |
| shownExpr | 12996 | 1 | — | 0180-plot.js |
| setItems | 12997 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13038 | 1 | — | 0190-sliders.js |
| sliderLetters | 13040 | 13 | — | 0190-sliders.js |
| withSliders | 13054 | 4 | — | 0190-sliders.js |
| sliderOf | 13061 | 9 | — | 0190-sliders.js |
| sliderSet | 13070 | 5 | — | 0190-sliders.js |
| sliderValues | 13075 | 5 | — | 0190-sliders.js |
| sliderShown | 13080 | 1 | — | 0190-sliders.js |
| sliderBox | 13083 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13209 | 22 | — | 0190-sliders.js |
| sliderGif | 13233 | 39 | — | 0190-sliders.js |
| frameWithBand | 13273 | 12 | — | 0190-sliders.js |
| closedCurve | 13287 | 6 | — | 0190-sliders.js |
| selfCrossings | 13299 | 35 | — | 0190-sliders.js |
| crossesItself | 13334 | 38 | — | 0190-sliders.js |
| overlapShare | 13375 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13411 | 1 | — | 0190-sliders.js |
| curveValue | 13412 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13428 | 23 | — | 0190-sliders.js |
| computeCurves | 13451 | 12 | — | 0190-sliders.js |
| curvesBox | 13464 | 8 | — | 0190-sliders.js |
| drawCurves | 13472 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13492 | 10 | — | 0190-sliders.js |
| openPlot | 13502 | 204 | — | 0190-sliders.js |
| openPlotWith | 13714 | 30 | — | 0190-sliders.js |
| askEngine | 13750 | 4 | — | 0190-sliders.js |
| numValue | 13758 | 5 | — | 0190-sliders.js |
| exactText | 13764 | 4 | — | 0190-sliders.js |
| withoutC | 13771 | 8 | — | 0190-sliders.js |
| applyPending | 13780 | 45 | — | 0190-sliders.js |
| compute | 13825 | 98 | — | 0190-sliders.js |
| autoView | 13923 | 50 | — | 0190-sliders.js |
| ctlRoom | 13974 | 4 | — | 0190-sliders.js |
| withoutRoom | 13979 | 5 | — | 0190-sliders.js |
| gifRoom | 13985 | 5 | — | 0190-sliders.js |
| niceStep | 13990 | 6 | — | 0190-sliders.js |
| engineNum | 13997 | 3 | — | 0190-sliders.js |
| fmt | 14001 | 7 | — | 0190-sliders.js |
| gridValues | 14010 | 8 | — | 0190-sliders.js |
| viewOk | 14019 | 4 | — | 0190-sliders.js |
| draw | 14023 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14134 | 27 | — | 0190-sliders.js |
| shortValue | 14163 | 10 | — | 0190-sliders.js |
| zoom | 14173 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14204 | 134 | — | 0190-sliders.js |
| showPoint | 14338 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14364 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14412 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14413 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14418 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14434 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14438 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14439 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14454 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14483 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14493 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14514 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14566 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14570 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14571 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14573 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14577 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14588 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14599 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14610 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14635 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14650 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14671 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14678 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14685 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14704 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14722 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14724 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14737 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14764 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14766 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14771 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14784 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14792 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14794 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14813 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14836 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14842 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14850 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14869 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14900 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14912 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14925 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14927 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14932 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14938 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14939 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14941 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14942 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14949 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14967 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14994 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15062 | 62 | — | 0230-area.js |
| syncAreaBox | 15125 | 8 | — | 0230-area.js |
| setAreaOpen | 15135 | 11 | — | 0230-area.js |
| revToggled | 15148 | 11 | — | 0230-area.js |
| revFailed | 15167 | 6 | — | 0230-area.js |
| revLit | 15173 | 1 | — | 0230-area.js |
| revTo3d | 15174 | 25 | — | 0230-area.js |
| revHint | 15201 | 13 | — | 0230-area.js |
| revReady | 15216 | 7 | — | 0230-area.js |
| buildShapes | 15227 | 27 | — | 0230-area.js |
| buildShapes2d | 15254 | 1 | — | 0230-area.js |
| drawShape2d | 15257 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15268 | 23 | — | 0230-area.js |
| areaG | 15291 | 1 | — | 0230-area.js |
| areaTyped | 15295 | 1 | — | 0230-area.js |
| areaPairChanged | 15296 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15368 | 16 | — | 0230-area.js |
| findCrossings | 15388 | 34 | — | 0230-area.js |
| crossingsOver | 15425 | 12 | — | 0230-area.js |
| niceNumber | 15439 | 14 | — | 0230-area.js |
| short | 15453 | 1 | — | 0230-area.js |
| numberPart | 15455 | 4 | — | 0230-area.js |
| splitRoots | 15460 | 8 | — | 0230-area.js |
| computeArea | 15471 | 11 | — | 0230-area.js |
| areaKey | 15483 | 4 | — | 0230-area.js |
| showAreaMode | 15487 | 7 | — | 0230-area.js |
| setAreaMode | 15494 | 11 | — | 0230-area.js |
| revealArea | 15506 | 9 | — | 0230-area.js |
| computeAreaOnly | 15516 | 75 | — | 0230-area.js |
| seriesY | 15593 | 11 | — | 0230-area.js |
| drawArea | 15604 | 88 | — | 0230-area.js |
| fmtK | 15693 | 5 | — | 0230-area.js |
| revState | 15699 | 4 | — | 0230-area.js |
| revUndoable | 15703 | 12 | — | 0230-area.js |
| revRestore | 15715 | 7 | — | 0230-area.js |
| revOpen | 15723 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15742 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15743 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15745 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15750 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15762 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15765 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15779 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15813 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15820 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15828 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15848 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15858 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15862 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15917 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15919 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16057 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16084 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16165 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16309 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16341 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16354 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16370 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16371 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16373 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16385 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16398 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16405 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16409 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16420 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16626 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16643 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16809 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16827 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16830 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16854 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16874 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16881 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16906 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16919 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16985 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17099 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17134 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17147 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17177 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17199 | 1 | — | 0260-volume.js |
| shapeTo3d | 17201 | 7 | — | 0260-volume.js |
| buildVolume3d | 17208 | 143 | — | 0260-volume.js |
| volumeAuto | 17353 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17365 | 6 | — | 0260-volume.js |
| drawSphere | 17373 | 25 | — | 0260-volume.js |
| clearVolume | 17399 | 8 | — | 0260-volume.js |
| setVolumeShade | 17409 | 15 | — | 0260-volume.js |
| solidNow | 17432 | 7 | — | 0260-volume.js |
| showSolidValues | 17439 | 17 | — | 0260-volume.js |
| solidRefresh | 17457 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17462 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17469 | 30 | — | 0260-volume.js |
| volumeSetup | 17500 | 10 | — | 0260-volume.js |
| realRegion | 17520 | 10 | — | 0260-volume.js |
| findRealRegion | 17530 | 58 | — | 0260-volume.js |
| signChanges | 17589 | 9 | — | 0260-volume.js |
| polar | 17598 | 1 | — | 0260-volume.js |
| regionExpr | 17601 | 6 | — | 0260-volume.js |
| regionNumeric | 17609 | 10 | — | 0260-volume.js |
| regionDigits | 17620 | 1 | — | 0260-volume.js |
| regionExact | 17626 | 1 | — | 0260-volume.js |
| regionIntegral | 17629 | 9 | — | 0260-volume.js |
| aboutValue | 17639 | 1 | — | 0260-volume.js |
| computeVolume | 17642 | 32 | — | 0260-volume.js |
| encOffer | 17677 | 9 | — | 0260-volume.js |
| computeSurface | 17688 | 64 | — | 0260-volume.js |
| encD | 17775 | 1 | — | 0260-volume.js |
| encGrid | 17777 | 5 | — | 0260-volume.js |
| encParts | 17783 | 22 | — | 0260-volume.js |
| encEdge | 17807 | 14 | — | 0260-volume.js |
| nearSimples | 17822 | 12 | — | 0260-volume.js |
| nearSimple | 17834 | 1 | — | 0260-volume.js |
| shiftSq | 17836 | 1 | — | 0260-volume.js |
| encValues | 17838 | 1 | — | 0260-volume.js |
| encRound | 17840 | 39 | — | 0260-volume.js |
| encRect | 17881 | 33 | — | 0260-volume.js |
| encSum | 17916 | 28 | — | 0260-volume.js |
| encNumeric | 17946 | 6 | — | 0260-volume.js |
| encText | 17953 | 12 | — | 0260-volume.js |
| encExpr | 17967 | 13 | — | 0260-volume.js |
| encIntegral | 17982 | 20 | — | 0260-volume.js |
| encRegion | 18005 | 34 | — | 0260-volume.js |
| computeEnclosed | 18040 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18130 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18131 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18144 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18156 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18177 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18179 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18278 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18350 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18367 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18367 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18369 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18376 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18391 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18399 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18405 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18439 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18449 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18461 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18545 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18551 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18560 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18633 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18635 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18644 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18669 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18700 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18766 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18786 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18799 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18810 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18811 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18817 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18867 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18868 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18874 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18898 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18907 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18938 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18945 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18948 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18955 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18973 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18977 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19001 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19008 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19013 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19014 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19198 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19211 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19261 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19269 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19285 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19319 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19337 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19338 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19345 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19351 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19363 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19368 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19383 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19402 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19423 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19473 | 10 | — | 0290-3d-plot-1.js |
| labText | 19484 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19487 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19488 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19499 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19514 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19519 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19538 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19553 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19582 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19584 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19586 | 1 | — | 0290-3d-plot-1.js |
| digits | 19588 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19598 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19602 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19609 | 29 | — | 0290-3d-plot-1.js |
| digText | 19639 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19648 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19650 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19652 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19656 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19668 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19748 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19757 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19773 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19780 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19953 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19980 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20009 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20030 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20042 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20055 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20068 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20128 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20131 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20160 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20238 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20269 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20311 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20357 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20364 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20370 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20379 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20384 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20390 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20391 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20392 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20396 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20397 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20398 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20406 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20458 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20482 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20539 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20569 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20600 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20624 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20631 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20686 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20693 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20904 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20923 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20966 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20969 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20970 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20972 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20976 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20982 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21097 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21146 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21166 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21301 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21314 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21371 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21492 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21657 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21700 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21900 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21921 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21923 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21934 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21953 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21984 | 1 | — | 0310-3d-plot-3.js |
| pp | 21986 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21989 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21996 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22006 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22013 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22051 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22091 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22099 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22106 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22136 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22138 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22145 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22162 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22176 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22251 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22366 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22436 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22465 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22518 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22543 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22602 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22614 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22866 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22870 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23653 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23666 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23687 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23718 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23938 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23939 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23941 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23950 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23951 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23953 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23956 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23957 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23963 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23974 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23975 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23988 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24021 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24035 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24055 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24078 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24102 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24123 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24138 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24158 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24184 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24194 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24217 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24230 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24256 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24786 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24792 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24794 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24813 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24871 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24875 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24881 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24889 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24901 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25104 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25107 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25110 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25111 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25112 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25138 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25145 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25157 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25166 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25186 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25209 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25215 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25219 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25238 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25276 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25320 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25354 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25356 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25357 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25363 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25365 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25377 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25390 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25402 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25413 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25432 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25445 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25467 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25474 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25486 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25491 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25536 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25564 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25579 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25616 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25684 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25897 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25922 | 14 | — | 0380-user-definitions.js |
| noteNames | 25937 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25953 | 26 | — | 0380-user-definitions.js |
| renameDef | 25983 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25992 | 1 | — | 0380-user-definitions.js |
| openDefs | 25993 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26140 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26148 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26167 | 9 | — | 0390-exchange-rates.js |
| openRates | 26176 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26210 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26220 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26221 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26230 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26241 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26251 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26295 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26316 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26328 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26341 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26354 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26355 | 28 | — | 0400-history-search-selection.js |
| selKey | 26388 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26389 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26413 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26438 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26446 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26474 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26482 | 12 | — | 0400-history-search-selection.js |
| selMore | 26494 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26567 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26572 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26584 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26585 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26601 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26610 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26635 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26660 | 12 | — | 0410-memory-keys.js |
| showMemory | 26672 | 6 | — | 0410-memory-keys.js |
| memOp | 26684 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26701 | 3 | — | 0410-memory-keys.js |
| memAdd | 26704 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26754 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26771 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26781 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26787 | 5 | — | 0420-what-is-new.js |
| closeNews | 26794 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26795 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26840 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26863 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26864 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26867 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26878 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26880 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26909 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26919 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26924 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26933 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26983 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26985 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27001 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27010 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27019 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27037 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27059 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27077 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27086 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27103 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27106 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27112 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27121 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27131 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27142 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27166 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27187 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27188 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27202 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27208 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27214 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27229 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27333 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27340 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27368 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27374 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27383 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27390 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27399 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27404 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27409 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27410 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27411 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27420 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27425 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27436 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27443 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27467 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27470 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27487 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27518 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27525 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27528 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27531 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27535 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27546 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27565 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27784 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27802 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27804 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27812 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27815 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27824 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27831 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27838 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27866 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27867 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27871 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27883 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27897 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27959 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27992 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28081 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28094 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28127 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28190 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28192 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28228 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28261 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28274 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28280 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28283 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28288 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28349 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28359 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28369 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28472 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28547 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28597 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28670 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28710 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28715 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28721 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28779 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28788 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28808 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28809 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28810 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28812 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28815 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28816 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28862 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28877 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28881 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28887 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28893 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28939 | 1 | — | 0450-conversion.js |
| fuelFrom | 28940 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28943 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28962 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28964 | 5 | — | 0460-statistics-1.js |
| statNum | 28970 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28985 | 5 | — | 0460-statistics-1.js |
| statVal | 28994 | 4 | — | 0460-statistics-1.js |
| statPlain | 29006 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29017 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29029 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29041 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29054 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29061 | 4 | — | 0460-statistics-1.js |
| statMedian | 29071 | 1 | — | 0460-statistics-1.js |
| statSum | 29075 | 5 | — | 0460-statistics-1.js |
| statOne | 29081 | 17 | — | 0460-statistics-1.js |
| allSame | 29101 | 1 | — | 0460-statistics-1.js |
| statLine | 29104 | 17 | — | 0460-statistics-1.js |
| statR2 | 29123 | 10 | — | 0460-statistics-1.js |
| statModels | 29134 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29253 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29263 | 14 | — | 0460-statistics-1.js |
| slipKey | 29305 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29307 | 155 | — | 0460-statistics-1.js |
| importDecode | 29477 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29494 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29515 | 7 | — | 0460-statistics-1.js |
| importParse | 29523 | 33 | — | 0460-statistics-1.js |
| importFailText | 29556 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29567 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29582 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29657 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29681 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29687 | 2 | — | 0460-statistics-1.js |
| noteWord | 29691 | 1 | — | 0460-statistics-1.js |
| noteUses | 29693 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29707 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30383 | 9 | — | 0460-statistics-1.js |
| DISTS | 30393 | 7 | — | 0460-statistics-1.js |
| distCheck | 30402 | 7 | — | 0460-statistics-1.js |
| distPdf | 30410 | 14 | — | 0460-statistics-1.js |
| distMoments | 30445 | 7 | — | 0470-statistics-2.js |
| distRange | 30452 | 8 | — | 0470-statistics-2.js |
| distExpr | 30466 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30483 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30526 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30554 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30570 | 8 | — | 0470-statistics-2.js |
| tickNum | 30578 | 1 | — | 0470-statistics-2.js |
| binStep | 30582 | 10 | — | 0470-statistics-2.js |
| statPoly | 30593 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30614 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30616 | 1 | — | 0470-statistics-2.js |
| statsNow | 30622 | 1 | — | 0470-statistics-2.js |
| statsWith | 30629 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30641 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30664 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30678 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31416 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31801 | 1 | — | 0480-tools-1.js |
| toolMatches | 31802 | 6 | — | 0480-tools-1.js |
| toolTexts | 31813 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31826 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31835 | 4 | — | 0480-tools-1.js |
| toolMoment | 31844 | 1 | — | 0480-tools-1.js |
| toolCopy | 31845 | 1 | — | 0480-tools-1.js |
| toolKeep | 31846 | 1 | — | 0480-tools-1.js |
| toolMemo | 31848 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31849 | 1 | — | 0480-tools-1.js |
| itApi | 31850 | 8 | — | 0480-tools-1.js |
| loadCAD | 31859 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31865 | 4 | — | 0480-tools-1.js |
| cadApi | 31869 | 12 | — | 0480-tools-1.js |
| openCAD | 31881 | 4 | — | 0480-tools-1.js |
| pickCad | 31887 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31912 | 8 | — | 0480-tools-1.js |
| cadArrived | 31920 | 26 | — | 0480-tools-1.js |
| loadAR | 31947 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31950 | 4 | — | 0480-tools-1.js |
| arApi | 31956 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31963 | 3 | — | 0480-tools-1.js |
| loadTech | 31969 | 4 | — | 0480-tools-1.js |
| jsonOf | 31973 | 1 | — | 0480-tools-1.js |
| techApi | 31974 | 23 | — | 0480-tools-1.js |
| openTech | 31997 | 3 | — | 0480-tools-1.js |
| addToolLine | 32002 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32016 | 1 | — | 0480-tools-1.js |
| itKindOf | 32021 | 15 | — | 0480-tools-1.js |
| itWork | 32036 | 4 | — | 0480-tools-1.js |
| itPreview | 32041 | 8 | — | 0480-tools-1.js |
| itCommit | 32050 | 8 | — | 0480-tools-1.js |
| updateItBand | 32061 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32077 | 3 | — | 0480-tools-1.js |
| useTool | 32080 | 11 | — | 0480-tools-1.js |
| toolRow | 32091 | 5 | — | 0480-tools-1.js |
| openTools | 32096 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32162 | 2 | — | 0480-tools-1.js |
| PV | 32165 | 23 | — | 0480-tools-1.js |
| PHYS | 32190 | 144 | — | 0480-tools-1.js |
| sigDigits | 32335 | 8 | — | 0480-tools-1.js |
| sigRound | 32345 | 13 | — | 0480-tools-1.js |
| unitShow | 32359 | 1 | — | 0480-tools-1.js |
| supNum | 32360 | 1 | — | 0480-tools-1.js |
| unitDim | 32363 | 8 | — | 0480-tools-1.js |
| physValue | 32373 | 14 | — | 0480-tools-1.js |
| physParse | 32388 | 6 | — | 0480-tools-1.js |
| physSolve | 32395 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32436 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32637 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32638 | 1 | — | 0480-tools-1.js |
| prRng | 32641 | 5 | — | 0480-tools-1.js |
| prGcd | 32646 | 1 | — | 0480-tools-1.js |
| prQ | 32647 | 1 | — | 0480-tools-1.js |
| prQtext | 32648 | 1 | — | 0480-tools-1.js |
| prPoly | 32651 | 9 | — | 0480-tools-1.js |
| prMake | 32661 | 75 | — | 0480-tools-1.js |
| prSteps | 32737 | 1 | — | 0480-tools-1.js |
| prAsk | 32738 | 6 | — | 0480-tools-1.js |
| prAnswer | 32745 | 8 | — | 0480-tools-1.js |
| prParts | 32754 | 7 | — | 0480-tools-1.js |
| prJudge | 32762 | 23 | — | 0480-tools-1.js |
| prHint | 32786 | 11 | — | 0480-tools-1.js |
| prRedo | 32797 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32798 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32799 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32803 | 2 | — | 0480-tools-1.js |
| prIsIT | 32805 | 1 | — | 0480-tools-1.js |
| prSub | 32806 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32807 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32808 | 76 | — | 0480-tools-1.js |
| prAskIT | 32884 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32910 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32922 | 18 | — | 0480-tools-1.js |
| prHintIT | 32941 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32969 | 32 | — | 0480-tools-1.js |
| itGoName | 33117 | 6 | — | 0490-tools-2.js |
| itGo | 33123 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33128 | 23 | — | 0490-tools-2.js |
| openITIndex | 33151 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33165 | 13 | — | 0490-tools-2.js |
| prPrint | 33178 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33188 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33298 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33382 | 1 | — | 0490-tools-2.js |
| cardOf | 33391 | 1 | — | 0490-tools-2.js |
| levelName | 33392 | 1 | — | 0490-tools-2.js |
| openLearn | 33393 | 30 | — | 0490-tools-2.js |
| cardGraph | 33424 | 34 | — | 0490-tools-2.js |
| cardExample | 33462 | 18 | — | 0490-tools-2.js |
| cardSection | 33480 | 1 | — | 0490-tools-2.js |
| symLearned | 33497 | 1 | — | 0490-tools-2.js |
| symDictInto | 33498 | 26 | — | 0490-tools-2.js |
| symExample | 33528 | 7 | — | 0490-tools-2.js |
| symSlider | 33536 | 25 | — | 0490-tools-2.js |
| openSymCard | 33562 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33589 | 33 | — | 0490-tools-2.js |
| openCard | 33623 | 34 | — | 0490-tools-2.js |
| autoArgs | 33658 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33668 | 27 | — | 0490-tools-2.js |
| keyWhere | 33699 | 8 | — | 0490-tools-2.js |
| howShown | 33707 | 1 | — | 0490-tools-2.js |
| howGo | 33708 | 1 | — | 0490-tools-2.js |
| howRow | 33709 | 9 | — | 0490-tools-2.js |
| cardForLine | 33719 | 24 | — | 0490-tools-2.js |
| cardKeys | 33744 | 1 | — | 0490-tools-2.js |
| cardHow | 33749 | 7 | — | 0490-tools-2.js |
| lsE | 33757 | 1 | — | 0490-tools-2.js |
| lsS | 33758 | 1 | — | 0490-tools-2.js |
| lessonFill | 33769 | 10 | — | 0490-tools-2.js |
| prHow | 33780 | 1 | — | 0490-tools-2.js |
| unitSheet | 33783 | 10 | — | 0490-tools-2.js |
| newestLine | 33796 | 1 | — | 0490-tools-2.js |
| openToolId | 33797 | 1 | — | 0490-tools-2.js |
| open3dTry | 33798 | 7 | — | 0490-tools-2.js |
| needLine | 33805 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33806 | 36 | — | 0490-tools-2.js |
| openAppCard | 33842 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33861 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33866 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33874 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33886 | 8 | — | 0500-lists.js |
| openLists | 33894 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33904 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33970 | 2 | — | 0510-result-actions.js |
| copyActs | 33972 | 1 | — | 0510-result-actions.js |
| valueSheet | 33973 | 6 | — | 0510-result-actions.js |
| resultSheet | 33987 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34000 | 7 | — | 0510-result-actions.js |
| keepResult | 34014 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34187 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34392 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34429 | 10 | — | 0520-settings.js |
| fitBar | 34445 | 8 | — | 0520-settings.js |
| fitEntry | 34463 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34479 | 10 | — | 0520-settings.js |
| precisionSheet | 34490 | 14 | — | 0520-settings.js |
| cycle | 34504 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34530 | 5 | — | 0530-about.js |
| shareApp | 34536 | 6 | — | 0530-about.js |
| sendFeedback | 34544 | 9 | — | 0530-about.js |
| openAbout | 34553 | 51 | — | 0530-about.js |
| loadLicenses | 34605 | 10 | — | 0530-about.js |
| openLicenses | 34615 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34645 | 1 | — | 0540-pro.js |
| proPrompt | 34651 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34688 | 5 | — | 0540-pro.js |
| openTerms | 34696 | 1 | — | 0540-pro.js |
| cautionLine | 34702 | 4 | — | 0540-pro.js |
| joinSentences | 34707 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34712 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34724 | 1 | — | 0540-pro.js |
| PRO_LINE | 34726 | 24 | — | 0540-pro.js |
| PRO_INFO | 34751 | 32 | — | 0540-pro.js |
| proFeatures | 34787 | 7 | — | 0540-pro.js |
| proIco | 34817 | 6 | — | 0540-pro.js |
| freeFeatures | 34824 | 6 | — | 0540-pro.js |
| openPro | 34830 | 7 | — | 0540-pro.js |
| proStrip | 34841 | 18 | — | 0540-pro.js |
| fillPro | 34859 | 78 | — | 0540-pro.js |
| buyPro | 34937 | 4 | — | 0540-pro.js |
| restorePro | 34941 | 5 | — | 0540-pro.js |
| proChanged | 34947 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34963 | 30 | — | 0550-export.js |
| plainNumber | 34998 | 4 | — | 0550-export.js |
| clearHistImport | 35010 | 4 | histImport | 0550-export.js |
| importHistory | 35014 | 6 | histImport | 0550-export.js |
| csvContext | 35035 | 6 | — | 0550-export.js |
| readContext | 35041 | 13 | — | 0550-export.js |
| mapSnapshot | 35054 | 1 | — | 0550-export.js |
| fitFormOk | 35059 | 1 | — | 0550-export.js |
| histArith | 35065 | 28 | — | 0550-export.js |
| histValueOk | 35093 | 1 | — | 0550-export.js |
| histDec | 35101 | 1 | — | 0550-export.js |
| histKindCell | 35109 | 1 | — | 0550-export.js |
| histValueCell | 35116 | 1 | — | 0550-export.js |
| histSolFits | 35119 | 9 | — | 0550-export.js |
| histValueFits | 35131 | 21 | — | 0550-export.js |
| histToolFromFile | 35156 | 15 | — | 0550-export.js |
| histKeyExpr | 35172 | 1 | — | 0550-export.js |
| histFromComma | 35174 | 7 | — | 0550-export.js |
| histFromFile | 35185 | 6 | — | 0550-export.js |
| histExprFromFile | 35194 | 4 | — | 0550-export.js |
| histMinute | 35200 | 1 | — | 0550-export.js |
| histFileSame | 35213 | 23 | — | 0550-export.js |
| histAnswerKey | 35239 | 6 | — | 0550-export.js |
| histSameLine | 35248 | 2 | — | 0550-export.js |
| renumberRead | 35254 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35269 | 6 | — | 0550-export.js |
| parseHistoryFile | 35276 | 91 | — | 0550-export.js |
| histCsvKey | 35392 | 1 | — | 0550-export.js |
| readHistoryFile | 35401 | 85 | histPinned | 0550-export.js |
| historyFileText | 35490 | 1 | — | 0550-export.js |
| exportHistory | 35493 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35524 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35529 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35537 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35547 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35553 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35562 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35580 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35610 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35633 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35640 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35675 | 7 | — | 0570-back-pause.js |
| resetKeys | 35686 | 5 | — | 0570-back-pause.js |
| resetSheet | 35691 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35716 | 12 | — | 0570-back-pause.js |
| undoReady | 35730 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35734 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35736 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35739 | 7 | — | 0570-back-pause.js |
| resetAll | 35746 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35776 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35785 | 23 | — | 0570-back-pause.js |
| defsOf | 35808 | 1 | — | 0570-back-pause.js |
| namesGone | 35810 | 10 | — | 0570-back-pause.js |
| putBackLater | 35823 | 7 | — | 0570-back-pause.js |
| lostSheet | 35832 | 10 | — | 0570-back-pause.js |
| resetUndo | 35842 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35903 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35912 | 4 | — | 0570-back-pause.js |
| plainObj | 35916 | 1 | — | 0570-back-pause.js |
| keptInner | 35918 | 1 | — | 0570-back-pause.js |
| nameOk | 35920 | 1 | — | 0570-back-pause.js |
| textOk | 35921 | 1 | — | 0570-back-pause.js |
| defVarOk | 35922 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35923 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35926 | 2 | — | 0570-back-pause.js |
| backupValue | 35929 | 56 | — | 0570-back-pause.js |
| backupCheck | 35988 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36037 | 4 | — | 0570-back-pause.js |
| utf8Size | 36062 | 10 | — | 0570-back-pause.js |
| megabytes | 36072 | 1 | — | 0570-back-pause.js |
| groupedInt | 36073 | 1 | — | 0570-back-pause.js |
| backupOver | 36075 | 35 | — | 0570-back-pause.js |
| backupData | 36111 | 24 | — | 0570-back-pause.js |
| backupExport | 36135 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36172 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36186 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36204 | 13 | — | 0570-back-pause.js |
| backupArrived | 36218 | 7 | — | 0570-back-pause.js |
| backupSheet | 36226 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36256 | 1 | — | 0570-back-pause.js |
| defineEach | 36258 | 12 | — | 0570-back-pause.js |
| backupApply | 36270 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36321 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36322 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36355 | 3 | — | 0580-boot.js |
| activeSkin | 36358 | 1 | — | 0580-boot.js |
| skinFace | 36360 | 6 | — | 0580-boot.js |
| openSettingAt | 36367 | 8 | — | 0580-boot.js |
| openThemes | 36376 | 5 | — | 0580-boot.js |
| closeSkinTip | 36386 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36387 | 21 | skinTip | 0580-boot.js |
| tellBars | 36411 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36421 | 7 | — | 0580-boot.js |
| addKeyHint | 36429 | 4 | — | 0580-boot.js |
| syncKeyHints | 36433 | 6 | — | 0580-boot.js |
| fitKeyHints | 36441 | 13 | — | 0580-boot.js |
| applyTheme | 36455 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36486 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36510 | 20 | — | 0580-boot.js |
| chooseLanguage | 36533 | 5 | — | 0580-boot.js |
| langAutoLabel | 36539 | 5 | — | 0580-boot.js |
| langAutoNote | 36544 | 1 | — | 0580-boot.js |
| setLanguage | 36545 | 25 | — | 0580-boot.js |
| boot | 36594 | 28 | — | 0580-boot.js |
| startupMark | 36627 | 8 | — | 0580-boot.js |
| startEngine | 36635 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
