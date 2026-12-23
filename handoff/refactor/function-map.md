# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,735、ページの関数の一番上の関数 1,610、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22869 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30713 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29747 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24256 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5174 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22613 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25692 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27603 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34228 | 205 | settings | 0520-settings.js |
| openPlot | 13508 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16423 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24908 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21699 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32473 | 193 | tools | 0480-tools-1.js |
| openWhole | 8949 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19017 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31451 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20692 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19783 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16646 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21491 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29347 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11254 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32227 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17209 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26032 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16168 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15921 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14207 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21165 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11415 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1706 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2697 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27837 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1580 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10679 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1713 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2203 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2438 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26202 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8078 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2662 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26330 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29620 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1710 | 46 | 2 | keepLine, releaseKept |
| histSel | 1688 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1715 | 7 | 2 | liveCell, liveCellOff |
| page | 1997 | 7 | 2 | setPage, settingsChanged |
| sugData | 12331 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36363 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1688 | 4 | 2 | closeNews, showNews |
| memory | 1690 | 4 | 2 | memAdd, memOp |
| fromBand | 1716 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 557 | 3 | 2 | ansAgain, ansBack |
| committing | 5151 | 3 | 2 | commit, commitWork |
| stopping | 5151 | 3 | 2 | commit, commitWork |
| skinTip | 36428 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1688 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1715 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1786 | 2 | 2 | autoFold, foldKeys |
| refitT | 775 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 856 | 1 | 2 | openSettings, saveSettings |
| livePending | 1714 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5151 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11788 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12331 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35049 | 1 | 2 | clearHistImport, importHistory |
| S | 824 | 81 | 1 | openSettings |
| NF | 895 | 45 | 1 | applyNumFmt |
| commaMode | 895 | 35 | 1 | applyNumFmt |
| engineReady | 3257 | 11 | 1 | startEngine |
| ansNos | 1597 | 8 | 1 | setAnsNos |
| PRO | 1146 | 6 | 1 | proChanged |
| keysFolded | 2247 | 6 | 1 | foldKeys |
| dualKeys | 2203 | 5 | 1 | applyDualKeys |
| histTouching | 1729 | 4 | 1 | histTouchEnd |
| rpnKeys | 2156 | 4 | 1 | buildKeypad |
| digitsSeen | 27047 | 4 | 1 | digitsMark |
| histReveal | 1719 | 3 | 1 | revealHistLine |
| pinch | 1846 | 3 | 1 | bindPinch |
| engineName | 34562 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 567 | 2 | 1 | setAnsFromPage |
| liveRes | 1714 | 2 | 1 | showPreview |
| progEl | 2375 | 2 | 1 | progBand |
| previewTimer | 3257 | 2 | 1 | exprChanged |
| busyTimer | 5151 | 2 | 1 | commitWork |
| flashTimer | 5449 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 775 | 1 | 1 | applyTextSize |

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
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 4 | — | 0020-helpers.js |
| copyText | 390 | 4 | — | 0020-helpers.js |
| openUrl | 394 | 4 | — | 0020-helpers.js |
| manualLang | 408 | 1 | — | 0020-helpers.js |
| manualUrl | 409 | 1 | — | 0020-helpers.js |
| manualPdf | 410 | 1 | — | 0020-helpers.js |
| loadManual | 411 | 11 | — | 0020-helpers.js |
| openManualWeb | 423 | 4 | — | 0020-helpers.js |
| openManual | 428 | 13 | — | 0020-helpers.js |
| renderManual | 441 | 32 | — | 0020-helpers.js |
| manualGo | 473 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 573 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 753 | 1 | — | 0040-settings.js |
| clampText | 754 | 1 | — | 0040-settings.js |
| textFactor | 755 | 1 | — | 0040-settings.js |
| textScale | 756 | 1 | — | 0040-settings.js |
| histScale | 757 | 1 | — | 0040-settings.js |
| wrapMode | 765 | 1 | — | 0040-settings.js |
| wrapChars | 766 | 1 | — | 0040-settings.js |
| applyWrap | 767 | 5 | — | 0040-settings.js |
| applyTextSize | 776 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 792 | 5 | refitT | 0040-settings.js |
| setTextFactor | 799 | 8 | — | 0040-settings.js |
| saveSettings | 857 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 877 | 4 | — | 0050-number-format.js |
| localeFormat | 884 | 11 | — | 0050-number-format.js |
| groupLike | 902 | 14 | — | 0050-number-format.js |
| applyNumFmt | 917 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 949 | 14 | — | 0050-number-format.js |
| isDigit | 963 | 1 | — | 0050-number-format.js |
| ungroupDots | 969 | 5 | — | 0050-number-format.js |
| toInternal | 974 | 10 | — | 0050-number-format.js |
| basedPoint | 985 | 1 | — | 0050-number-format.js |
| toDisplay | 987 | 8 | — | 0050-number-format.js |
| mathSource | 1012 | 13 | — | 0050-number-format.js |
| commaMath | 1026 | 17 | — | 0050-number-format.js |
| decSign | 1044 | 1 | — | 0050-number-format.js |
| digitSpaces | 1056 | 22 | — | 0050-number-format.js |
| groupedRun | 1081 | 11 | — | 0050-number-format.js |
| barsProblem | 1095 | 5 | — | 0050-number-format.js |
| formatProblem | 1101 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1147 | 8 | — | 0060-pro.js |
| proOffered | 1155 | 1 | — | 0060-pro.js |
| hasPro | 1156 | 1 | — | 0060-pro.js |
| proGate | 1227 | 6 | — | 0060-pro.js |
| maxPrecision | 1233 | 1 | — | 0060-pro.js |
| try3dLeft | 1243 | 4 | — | 0060-pro.js |
| can3d | 1247 | 1 | — | 0060-pro.js |
| may3d | 1249 | 1 | — | 0060-pro.js |
| open3dOk | 1251 | 6 | — | 0060-pro.js |
| startTry3d | 1257 | 6 | — | 0060-pro.js |
| endTry3d | 1264 | 7 | — | 0060-pro.js |
| showTry3d | 1271 | 1 | — | 0060-pro.js |
| trycadLeft | 1276 | 1 | — | 0060-pro.js |
| trycadMark | 1280 | 1 | — | 0060-pro.js |
| trycadWasOn | 1281 | 1 | — | 0060-pro.js |
| cadOk | 1282 | 12 | — | 0060-pro.js |
| endTrycad | 1294 | 6 | — | 0060-pro.js |
| left3d | 1302 | 6 | — | 0060-pro.js |
| reviewApi | 1332 | 4 | — | 0060-pro.js |
| reviewRec | 1336 | 1 | — | 0060-pro.js |
| installTime | 1344 | 6 | — | 0060-pro.js |
| reviewWhy | 1351 | 22 | — | 0060-pro.js |
| reviewMoment | 1374 | 6 | — | 0060-pro.js |
| askReview | 1380 | 6 | — | 0060-pro.js |
| reviewNote | 1386 | 1 | — | 0060-pro.js |
| noteUse | 1392 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1397 | 9 | — | 0060-pro.js |
| reviewDone | 1407 | 7 | — | 0060-pro.js |
| decimalsOnly | 1421 | 1 | — | 0060-pro.js |
| optsFor | 1422 | 4 | — | 0060-pro.js |
| addNotes | 1429 | 4 | — | 0060-pro.js |
| exactBeside | 1436 | 4 | — | 0060-pro.js |
| plainerForms | 1440 | 17 | — | 0060-pro.js |
| engineOpts | 1457 | 7 | — | 0060-pro.js |
| timeLimit | 1487 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1505 | 14 | — | 0070-history.js |
| histLineCheck | 1545 | 16 | — | 0070-history.js |
| validAnsNo | 1561 | 1 | — | 0070-history.js |
| histNoOf | 1579 | 1 | — | 0070-history.js |
| numberLines | 1582 | 6 | histNo | 0070-history.js |
| ansSkip | 1596 | 1 | — | 0070-history.js |
| setAnsNos | 1605 | 4 | ansNos | 0070-history.js |
| ansOf | 1611 | 13 | — | 0070-history.js |
| ansFollowHistory | 1626 | 12 | — | 0070-history.js |
| ansNowIndex | 1639 | 6 | — | 0070-history.js |
| toAsk | 1660 | 1 | — | 0070-history.js |
| askUses | 1661 | 16 | — | 0070-history.js |
| saveHistoryNow | 1678 | 1 | — | 0070-history.js |
| trimHistory | 1681 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1740 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1746 | 1 | — | 0080-elements-1.js |
| histUser | 1747 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1748 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1774 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1789 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1800 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1822 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1828 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1847 | 1 | — | 0080-elements-1.js |
| pinchApply | 1850 | 9 | — | 0080-elements-1.js |
| freezeLong | 1863 | 9 | — | 0080-elements-1.js |
| thawLong | 1872 | 1 | — | 0080-elements-1.js |
| bindPinch | 1873 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1983 | 1 | — | 0080-elements-1.js |
| makeKey | 2022 | 44 | — | 0080-elements-1.js |
| bindPress | 2069 | 26 | — | 0080-elements-1.js |
| openVarPop | 2098 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2112 | 1 | — | 0080-elements-1.js |
| symPage | 2116 | 23 | — | 0080-elements-1.js |
| symFields | 2140 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2157 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2205 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2228 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2229 | 12 | — | 0080-elements-1.js |
| foldKeys | 2248 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2264 | 35 | — | 0080-elements-1.js |
| setPage | 2299 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2312 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2325 | 9 | — | 0080-elements-1.js |
| progOn | 2345 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2346 | 4 | — | 0080-elements-1.js |
| progType | 2351 | 7 | — | 0080-elements-1.js |
| progInt | 2359 | 5 | — | 0080-elements-1.js |
| progParts | 2364 | 11 | — | 0080-elements-1.js |
| progBand | 2376 | 10 | progEl | 0080-elements-1.js |
| progSave | 2386 | 1 | — | 0080-elements-1.js |
| rpnClean | 2402 | 9 | — | 0080-elements-1.js |
| rpnItem | 2412 | 8 | — | 0080-elements-1.js |
| rpnLine | 2421 | 1 | — | 0080-elements-1.js |
| rpnFill | 2423 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2430 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2437 | 1 | — | 0080-elements-1.js |
| rpnSave | 2439 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2440 | 1 | — | 0080-elements-1.js |
| rpnKey | 2444 | 7 | — | 0080-elements-1.js |
| rpnArg | 2454 | 14 | — | 0080-elements-1.js |
| rpnWork | 2471 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2481 | 1 | — | 0080-elements-1.js |
| rpnTake | 2482 | 15 | — | 0080-elements-1.js |
| rpnOp | 2497 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2522 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2533 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2544 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2550 | 7 | — | 0080-elements-1.js |
| rpnShown | 2561 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2574 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2605 | 6 | — | 0080-elements-1.js |
| progRefresh | 2612 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2617 | 37 | — | 0080-elements-1.js |
| offerUndo | 2663 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2668 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2686 | 8 | — | 0080-elements-1.js |
| tgt | 2698 | 1 | — | 0080-elements-1.js |
| targetChanged | 2699 | 1 | — | 0080-elements-1.js |
| boxSelected | 2701 | 1 | — | 0080-elements-1.js |
| insert | 2702 | 32 | — | 0080-elements-1.js |
| naturalKey | 2739 | 17 | — | 0080-elements-1.js |
| naturalMove | 2758 | 11 | — | 0080-elements-1.js |
| mlOn | 2776 | 1 | — | 0080-elements-1.js |
| mlSetup | 2787 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2816 | 1 | — | 0080-elements-1.js |
| mlFromField | 2819 | 12 | — | 0080-elements-1.js |
| mlChanged | 2832 | 12 | — | 0080-elements-1.js |
| mlWords | 2845 | 5 | — | 0080-elements-1.js |
| mlTeX | 2855 | 15 | — | 0080-elements-1.js |
| mlInsert | 2871 | 11 | — | 0080-elements-1.js |
| mlAction | 2883 | 9 | — | 0080-elements-1.js |
| action | 2892 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2982 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3100 | 14 | — | 0080-elements-1.js |
| autosize | 3114 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3136 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3143 | 15 | — | 0080-elements-1.js |
| revealX | 3158 | 15 | — | 0080-elements-1.js |
| focusExpr | 3173 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3191 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3224 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3240 | 7 | — | 0090-elements-2.js |
| normalizeField | 3247 | 7 | — | 0090-elements-2.js |
| noteField | 3264 | 9 | — | 0090-elements-2.js |
| stepField | 3273 | 13 | — | 0090-elements-2.js |
| syncTyping | 3288 | 1 | — | 0090-elements-2.js |
| exprChanged | 3289 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3310 | 1 | — | 0090-elements-2.js |
| asRead | 3311 | 1 | — | 0090-elements-2.js |
| treeProblem | 3313 | 16 | — | 0090-elements-2.js |
| isOpen | 3330 | 1 | — | 0090-elements-2.js |
| updateMathView | 3334 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3364 | 8 | — | 0090-elements-2.js |
| mathMarks | 3375 | 9 | — | 0090-elements-2.js |
| naturalSource | 3387 | 8 | — | 0090-elements-2.js |
| revealAt | 3395 | 10 | — | 0090-elements-2.js |
| revealIn | 3406 | 5 | — | 0090-elements-2.js |
| inputNotes | 3443 | 74 | — | 0090-elements-2.js |
| withNotes | 3519 | 10 | — | 0090-elements-2.js |
| previewFor | 3531 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3556 | 9 | — | 0090-elements-2.js |
| previewRefs | 3568 | 9 | — | 0090-elements-2.js |
| runPreview | 3577 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3614 | 16 | — | 0090-elements-2.js |
| shownText | 3631 | 6 | — | 0090-elements-2.js |
| displayResult | 3637 | 6 | — | 0090-elements-2.js |
| copyResultText | 3645 | 5 | — | 0090-elements-2.js |
| latexOf | 3653 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3687 | 20 | — | 0090-elements-2.js |
| ungroupText | 3709 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3715 | 4 | — | 0090-elements-2.js |
| resultText | 3719 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3730 | 40 | — | 0090-elements-2.js |
| supText | 3783 | 1 | — | 0090-elements-2.js |
| topApprox | 3785 | 13 | — | 0090-elements-2.js |
| resultLines | 3799 | 7 | — | 0090-elements-2.js |
| hasUnits | 3807 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3813 | 7 | — | 0090-elements-2.js |
| numberNodes | 3823 | 41 | — | 0090-elements-2.js |
| plainInto | 3865 | 14 | — | 0090-elements-2.js |
| groupText | 3885 | 14 | — | 0090-elements-2.js |
| mathWords | 3903 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3967 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3998 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4035 | 7 | — | 0090-elements-2.js |
| showResult | 4042 | 20 | — | 0090-elements-2.js |
| showReply | 4062 | 1 | — | 0090-elements-2.js |
| fitLines | 4065 | 27 | — | 0090-elements-2.js |
| isMathWord | 4095 | 1 | — | 0090-elements-2.js |
| mathResult | 4098 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4238 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4239 | 6 | — | 0090-elements-2.js |
| localMessage | 4245 | 13 | — | 0090-elements-2.js |
| sayable | 4266 | 1 | — | 0090-elements-2.js |
| POLE | 4267 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4268 | 1 | — | 0090-elements-2.js |
| typedCall | 4270 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4274 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4285 | 1 | — | 0100-giac-1.js |
| casKind | 4289 | 4 | — | 0100-giac-1.js |
| lateReply | 4293 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4295 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4306 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4307 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4317 | 7 | — | 0100-giac-1.js |
| casHint | 4325 | 13 | — | 0100-giac-1.js |
| casLoad | 4341 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4345 | 9 | — | 0100-giac-1.js |
| casFailText | 4356 | 1 | — | 0100-giac-1.js |
| casPlain | 4363 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4364 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4369 | 6 | — | 0100-giac-1.js |
| casSame | 4377 | 5 | — | 0100-giac-1.js |
| casNum | 4398 | 7 | — | 0100-giac-1.js |
| casClose | 4407 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4411 | 1 | — | 0100-giac-1.js |
| listOf | 4412 | 1 | — | 0100-giac-1.js |
| casCheck | 4413 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4520 | 4 | — | 0100-giac-1.js |
| casDefinite | 4529 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4581 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4611 | 21 | — | 0100-giac-1.js |
| topSplit | 4633 | 9 | — | 0100-giac-1.js |
| casAngled | 4647 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4653 | 12 | — | 0100-giac-1.js |
| casSigned | 4668 | 9 | — | 0100-giac-1.js |
| casTry | 4677 | 132 | casUsed | 0100-giac-1.js |
| withGiac | 4814 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4835 | 57 | — | 0100-giac-1.js |
| whyNone | 4893 | 6 | — | 0100-giac-1.js |
| topArgs | 4900 | 10 | — | 0100-giac-1.js |
| orderNote | 4914 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4917 | 1 | — | 0100-giac-1.js |
| engineForm | 4918 | 1 | — | 0100-giac-1.js |
| exactAgain | 4929 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4940 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4978 | 15 | — | 0100-giac-1.js |
| quantityName | 4993 | 1 | — | 0100-giac-1.js |
| dimText | 4995 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5007 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5012 | 25 | — | 0100-giac-1.js |
| showPreview | 5045 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5057 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5058 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5059 | 36 | — | 0100-giac-1.js |
| inchHint | 5098 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5109 | 1 | — | 0100-giac-1.js |
| symbolNote | 5112 | 20 | — | 0100-giac-1.js |
| inchNote | 5132 | 11 | — | 0100-giac-1.js |
| cutMessage | 5144 | 6 | — | 0100-giac-1.js |
| commit | 5162 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5174 | 254 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5443 | 1 | — | 0100-giac-1.js |
| keptStale | 5444 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5446 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5450 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5457 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5501 | 19 | — | 0100-giac-1.js |
| releaseKept | 5522 | 31 | kept | 0100-giac-1.js |
| keptCut | 5559 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5607 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5631 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5641 | 16 | — | 0100-giac-1.js |
| definitionMade | 5657 | 24 | — | 0100-giac-1.js |
| setInput | 5681 | 9 | — | 0100-giac-1.js |
| hasAns | 5696 | 1 | — | 0110-giac-2.js |
| ansResolved | 5697 | 13 | — | 0110-giac-2.js |
| ansAgain | 5715 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5739 | 7 | — | 0110-giac-2.js |
| announce | 5771 | 7 | — | 0110-giac-2.js |
| formBoxes | 5804 | 1 | — | 0110-giac-2.js |
| cfRow | 5806 | 1 | — | 0110-giac-2.js |
| cfCol | 5807 | 1 | — | 0110-giac-2.js |
| cfOp | 5808 | 1 | — | 0110-giac-2.js |
| cfBig | 5809 | 1 | — | 0110-giac-2.js |
| cfT | 5810 | 1 | — | 0110-giac-2.js |
| cfLbl | 5811 | 1 | — | 0110-giac-2.js |
| textWidth | 5911 | 1 | — | 0110-giac-2.js |
| cfTeX | 5913 | 1 | — | 0110-giac-2.js |
| renderTeX | 5914 | 4 | — | 0110-giac-2.js |
| scanBox | 5922 | 11 | — | 0110-giac-2.js |
| boxText | 5934 | 5 | — | 0110-giac-2.js |
| isName | 5939 | 1 | — | 0110-giac-2.js |
| asUnknown | 5942 | 5 | — | 0110-giac-2.js |
| formUnknown | 5950 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5952 | 9 | — | 0110-giac-2.js |
| formVar | 5962 | 5 | — | 0110-giac-2.js |
| formValue | 5967 | 10 | — | 0110-giac-2.js |
| eqNames | 5978 | 4 | — | 0110-giac-2.js |
| countEq | 5982 | 1 | — | 0110-giac-2.js |
| formProblems | 5984 | 36 | — | 0110-giac-2.js |
| formMissing | 6021 | 9 | — | 0110-giac-2.js |
| openForm | 6031 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6154 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6216 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6240 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6290 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6294 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6329 | 7 | — | 0110-giac-2.js |
| showCellPos | 6336 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6341 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6369 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6379 | 1 | — | 0110-giac-2.js |
| buildEquations | 6380 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6414 | 2 | — | 0110-giac-2.js |
| removeEquation | 6416 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6427 | 6 | — | 0110-giac-2.js |
| eqSide | 6434 | 5 | — | 0110-giac-2.js |
| solveExpr | 6439 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6453 | 4 | — | 0110-giac-2.js |
| closeForm | 6457 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6469 | 4 | — | 0110-giac-2.js |
| focusBox | 6476 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6485 | 11 | — | 0110-giac-2.js |
| formEnter | 6499 | 17 | — | 0110-giac-2.js |
| formChanged | 6516 | 68 | — | 0110-giac-2.js |
| revealResult | 6588 | 14 | — | 0110-giac-2.js |
| formInsert | 6603 | 17 | — | 0110-giac-2.js |
| formCalculate | 6620 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6653 | 8 | — | 0110-giac-2.js |
| formRestore | 6661 | 8 | — | 0110-giac-2.js |
| formRemember | 6670 | 19 | — | 0110-giac-2.js |
| keepDraft | 6692 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6697 | 5 | — | 0110-giac-2.js |
| formStep | 6703 | 14 | — | 0110-giac-2.js |
| formClear | 6717 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6728 | 23 | — | 0110-giac-2.js |
| matrixCells | 6752 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6762 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6775 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6792 | 11 | — | 0110-giac-2.js |
| pasteValue | 6805 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6813 | 10 | — | 0110-giac-2.js |
| pastedValues | 6824 | 12 | — | 0110-giac-2.js |
| pasteText | 6838 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6844 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6911 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6920 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6949 | 27 | — | 0110-giac-2.js |
| parseBlock | 6976 | 17 | — | 0110-giac-2.js |
| formPaste | 6993 | 42 | — | 0110-giac-2.js |
| splitTop | 7037 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7048 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7091 | 9 | — | 0110-giac-2.js |
| hasX | 7106 | 1 | — | 0110-giac-2.js |
| r6 | 7107 | 1 | — | 0110-giac-2.js |
| eqVars | 7108 | 4 | — | 0110-giac-2.js |
| formGraphable | 7112 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7132 | 12 | — | 0110-giac-2.js |
| around | 7144 | 1 | — | 0110-giac-2.js |
| pairText | 7145 | 1 | — | 0110-giac-2.js |
| formGraph | 7146 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7230 | 11 | — | 0120-giac-3.js |
| plotSystem | 7242 | 15 | — | 0120-giac-3.js |
| matrixRows | 7268 | 15 | — | 0120-giac-3.js |
| graphRoute | 7283 | 32 | — | 0120-giac-3.js |
| graphOf | 7315 | 23 | — | 0120-giac-3.js |
| graphLabel | 7339 | 2 | — | 0120-giac-3.js |
| plottable | 7346 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7355 | 1 | — | 0120-giac-3.js |
| beforeClose | 7357 | 4 | — | 0120-giac-3.js |
| selectBox | 7363 | 17 | — | 0120-giac-3.js |
| firstPart | 7382 | 5 | — | 0120-giac-3.js |
| referenceParts | 7400 | 1 | — | 0120-giac-3.js |
| referenceText | 7401 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7402 | 1 | — | 0120-giac-3.js |
| lineRefs | 7404 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7405 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7427 | 16 | — | 0120-giac-3.js |
| rowValue | 7473 | 7 | — | 0120-giac-3.js |
| insertText | 7483 | 8 | — | 0120-giac-3.js |
| wrapValue | 7491 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7505 | 7 | — | 0120-giac-3.js |
| roundHowText | 7513 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7519 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7544 | 4 | — | 0120-giac-3.js |
| wideDec | 7551 | 1 | — | 0120-giac-3.js |
| withZeros | 7553 | 5 | — | 0120-giac-3.js |
| sureZeros | 7559 | 11 | — | 0120-giac-3.js |
| halfUlp | 7571 | 6 | — | 0120-giac-3.js |
| keptValue | 7584 | 7 | — | 0120-giac-3.js |
| applyUnc | 7593 | 12 | — | 0120-giac-3.js |
| settlePM | 7609 | 1 | — | 0120-giac-3.js |
| settleUnc | 7614 | 22 | — | 0120-giac-3.js |
| pmRight | 7653 | 1 | — | 0120-giac-3.js |
| lossKind | 7654 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7669 | 1 | — | 0120-giac-3.js |
| lossFound | 7672 | 18 | — | 0120-giac-3.js |
| settleLoss | 7692 | 31 | — | 0120-giac-3.js |
| lossPreview | 7725 | 6 | — | 0120-giac-3.js |
| decParts | 7733 | 6 | — | 0120-giac-3.js |
| sigDigits | 7740 | 1 | — | 0120-giac-3.js |
| roundSig | 7742 | 12 | — | 0120-giac-3.js |
| decAgree | 7755 | 7 | — | 0120-giac-3.js |
| curPrecision | 7763 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7767 | 1 | — | 0120-giac-3.js |
| ansBack | 7783 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7801 | 1 | — | 0120-giac-3.js |
| bigGet | 7807 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7810 | 1 | — | 0120-giac-3.js |
| bigTried | 7811 | 1 | — | 0120-giac-3.js |
| hpGet | 7812 | 1 | — | 0120-giac-3.js |
| selUnc | 7816 | 5 | — | 0120-giac-3.js |
| lineUsable | 7822 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7824 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7828 | 5 | — | 0120-giac-3.js |
| refApprox | 7834 | 12 | — | 0120-giac-3.js |
| refineRefs | 7850 | 31 | — | 0120-giac-3.js |
| askExact | 7887 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7895 | 10 | — | 0120-giac-3.js |
| knowSure | 7907 | 26 | — | 0120-giac-3.js |
| sureRefs | 7934 | 1 | — | 0120-giac-3.js |
| lineAgain | 7940 | 1 | — | 0120-giac-3.js |
| ungrouped | 7941 | 1 | — | 0120-giac-3.js |
| bigExact | 7942 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7984 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7996 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8002 | 4 | — | 0120-giac-3.js |
| insertResult | 8007 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8045 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8054 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8056 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8062 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8063 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8071 | 1 | — | 0120-giac-3.js |
| renderHistory | 8079 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8118 | 4 | — | 0120-giac-3.js |
| drawOlder | 8122 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8137 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8141 | 12 | — | 0120-giac-3.js |
| historyItem | 8154 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8217 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8243 | 16 | — | 0120-giac-3.js |
| oneItems | 8265 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8266 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8267 | 11 | — | 0120-giac-3.js |
| oneLines | 8278 | 14 | — | 0120-giac-3.js |
| edgeFade | 8294 | 6 | — | 0120-giac-3.js |
| fadeSel | 8304 | 1 | — | 0120-giac-3.js |
| fadesIn | 8305 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8318 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8327 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8353 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8404 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8405 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8413 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8447 | 93 | — | 0120-giac-3.js |
| functionOfX | 8543 | 8 | — | 0120-giac-3.js |
| outerParens | 8552 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8571 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8630 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8640 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8650 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8663 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8667 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8679 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8681 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8694 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8697 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8717 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8723 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8724 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8731 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8761 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8762 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8766 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8784 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8902 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8949 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9135 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9197 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9229 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9250 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10364 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10378 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10381 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10387 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10388 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10405 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10409 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10410 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10422 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10432 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10494 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10534 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10663 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10705 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10712 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10713 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10725 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10726 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10727 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10728 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10734 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10760 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10768 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10834 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10876 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10885 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10894 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10903 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10913 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10927 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10943 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10948 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10960 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10961 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10963 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10966 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10972 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10984 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10985 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10987 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10996 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11011 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11022 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11023 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11040 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11056 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11071 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11085 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11086 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11088 | 41 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11134 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11152 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11160 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11181 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11182 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11193 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11206 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11240 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11254 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11407 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11416 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11434 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11443 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11464 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11470 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11491 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11497 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11507 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11522 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11554 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11559 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11598 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11627 | 17 | — | 0150-a-line-of-the.js |
| panel | 11646 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11691 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11760 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11768 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11789 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11794 | 14 | — | 0160-examples.js |
| runStarter | 11808 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11818 | 1 | — | 0160-examples.js |
| useExample | 11960 | 5 | — | 0160-examples.js |
| openExamples | 11965 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11999 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12034 | 7 | — | 0170-catalogs.js |
| catName | 12078 | 1 | — | 0170-catalogs.js |
| openCatalog | 12197 | 73 | — | 0170-catalogs.js |
| catalogRow | 12270 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12304 | 11 | — | 0170-catalogs.js |
| useItem | 12315 | 5 | — | 0170-catalogs.js |
| unitText | 12357 | 5 | — | 0170-catalogs.js |
| loadSugData | 12362 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12369 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12397 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12413 | 15 | — | 0170-catalogs.js |
| unitsIn | 12430 | 14 | — | 0170-catalogs.js |
| unitNote | 12444 | 1 | — | 0170-catalogs.js |
| conversionChips | 12479 | 13 | — | 0170-catalogs.js |
| nameChips | 12494 | 40 | — | 0170-catalogs.js |
| unitCategory | 12535 | 4 | — | 0170-catalogs.js |
| showSuggest | 12539 | 11 | — | 0170-catalogs.js |
| applySuggest | 12551 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12572 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12614 | 62 | — | 0170-catalogs.js |
| argContext | 12681 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12699 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12735 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12763 | 1 | — | 0180-plot.js |
| topParts | 12765 | 12 | — | 0180-plot.js |
| topEquals | 12778 | 9 | — | 0180-plot.js |
| lineItems | 12790 | 28 | — | 0180-plot.js |
| equal2dKey | 12822 | 1 | — | 0180-plot.js |
| equal2dFor | 12823 | 9 | — | 0180-plot.js |
| plotItems | 12832 | 7 | — | 0180-plot.js |
| itemDefines | 12842 | 1 | — | 0180-plot.js |
| boxKind | 12856 | 1 | — | 0180-plot.js |
| tRange | 12858 | 1 | — | 0180-plot.js |
| sampleCurve | 12860 | 27 | — | 0180-plot.js |
| marchCells | 12889 | 48 | — | 0180-plot.js |
| gridAxis | 12937 | 1 | — | 0180-plot.js |
| computeImplicit | 12939 | 50 | — | 0180-plot.js |
| implicitWindow | 12990 | 8 | — | 0180-plot.js |
| shownExpr | 13001 | 1 | — | 0180-plot.js |
| setItems | 13002 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13042 | 1 | — | 0190-sliders.js |
| sliderLetters | 13044 | 10 | — | 0190-sliders.js |
| withSliders | 13055 | 7 | — | 0190-sliders.js |
| sliderOf | 13065 | 9 | — | 0190-sliders.js |
| sliderSet | 13074 | 5 | — | 0190-sliders.js |
| sliderValues | 13079 | 5 | — | 0190-sliders.js |
| sliderShown | 13084 | 1 | — | 0190-sliders.js |
| sliderBox | 13087 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13215 | 22 | — | 0190-sliders.js |
| sliderGif | 13239 | 39 | — | 0190-sliders.js |
| frameWithBand | 13279 | 12 | — | 0190-sliders.js |
| closedCurve | 13293 | 6 | — | 0190-sliders.js |
| selfCrossings | 13305 | 35 | — | 0190-sliders.js |
| crossesItself | 13340 | 38 | — | 0190-sliders.js |
| overlapShare | 13381 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13417 | 1 | — | 0190-sliders.js |
| curveValue | 13418 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13434 | 23 | — | 0190-sliders.js |
| computeCurves | 13457 | 12 | — | 0190-sliders.js |
| curvesBox | 13470 | 8 | — | 0190-sliders.js |
| drawCurves | 13478 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13498 | 10 | — | 0190-sliders.js |
| openPlot | 13508 | 204 | — | 0190-sliders.js |
| openPlotWith | 13720 | 30 | — | 0190-sliders.js |
| askEngine | 13755 | 4 | — | 0190-sliders.js |
| askNumber | 13764 | 4 | — | 0190-sliders.js |
| askText | 13770 | 1 | — | 0190-sliders.js |
| withoutC | 13774 | 8 | — | 0190-sliders.js |
| applyPending | 13783 | 45 | — | 0190-sliders.js |
| compute | 13828 | 98 | — | 0190-sliders.js |
| autoView | 13926 | 50 | — | 0190-sliders.js |
| ctlRoom | 13977 | 4 | — | 0190-sliders.js |
| withoutRoom | 13982 | 5 | — | 0190-sliders.js |
| gifRoom | 13988 | 5 | — | 0190-sliders.js |
| niceStep | 13993 | 6 | — | 0190-sliders.js |
| engineNum | 14000 | 3 | — | 0190-sliders.js |
| fmt | 14004 | 7 | — | 0190-sliders.js |
| gridValues | 14013 | 8 | — | 0190-sliders.js |
| viewOk | 14022 | 4 | — | 0190-sliders.js |
| draw | 14026 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14137 | 27 | — | 0190-sliders.js |
| shortValue | 14166 | 10 | — | 0190-sliders.js |
| zoom | 14176 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14207 | 134 | — | 0190-sliders.js |
| showPoint | 14341 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14367 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14415 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14416 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14421 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14437 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14441 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14442 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14457 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14486 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14496 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14517 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14569 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14573 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14574 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14576 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14580 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14591 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14602 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14612 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14638 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14654 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14675 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14682 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14689 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14708 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14726 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14728 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14741 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14768 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14770 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14775 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14788 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14796 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14798 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14818 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14841 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14847 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14854 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14873 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14904 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14916 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14929 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14931 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14936 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14942 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14943 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14945 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14946 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14953 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14964 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14992 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15060 | 62 | — | 0230-area.js |
| syncAreaBox | 15123 | 8 | — | 0230-area.js |
| setAreaOpen | 15133 | 11 | — | 0230-area.js |
| revToggled | 15146 | 11 | — | 0230-area.js |
| revFailed | 15165 | 6 | — | 0230-area.js |
| revLit | 15171 | 1 | — | 0230-area.js |
| revTo3d | 15172 | 25 | — | 0230-area.js |
| revHint | 15199 | 13 | — | 0230-area.js |
| revReady | 15214 | 7 | — | 0230-area.js |
| buildShapes | 15225 | 27 | — | 0230-area.js |
| buildShapes2d | 15252 | 1 | — | 0230-area.js |
| drawShape2d | 15255 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15267 | 23 | — | 0230-area.js |
| areaG | 15290 | 1 | — | 0230-area.js |
| areaTyped | 15294 | 1 | — | 0230-area.js |
| areaPairChanged | 15295 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15367 | 16 | — | 0230-area.js |
| findCrossings | 15387 | 35 | — | 0230-area.js |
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
| revSolve | 15765 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15780 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15814 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15821 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15829 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15850 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15860 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15864 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15919 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15921 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16059 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16086 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16168 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16312 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16344 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16357 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16373 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16374 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16376 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16388 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16401 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16408 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16412 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16423 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16629 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16646 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16811 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16829 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16832 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16856 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16876 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16883 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16908 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16921 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16987 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17100 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17135 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17148 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17178 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17200 | 1 | — | 0260-volume.js |
| shapeTo3d | 17202 | 7 | — | 0260-volume.js |
| buildVolume3d | 17209 | 143 | — | 0260-volume.js |
| volumeAuto | 17354 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17366 | 6 | — | 0260-volume.js |
| drawSphere | 17374 | 26 | — | 0260-volume.js |
| clearVolume | 17401 | 8 | — | 0260-volume.js |
| setVolumeShade | 17411 | 15 | — | 0260-volume.js |
| solidNow | 17434 | 7 | — | 0260-volume.js |
| showSolidValues | 17441 | 17 | — | 0260-volume.js |
| solidRefresh | 17459 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17464 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17471 | 30 | — | 0260-volume.js |
| volumeSetup | 17502 | 10 | — | 0260-volume.js |
| realRegion | 17522 | 10 | — | 0260-volume.js |
| findRealRegion | 17532 | 58 | — | 0260-volume.js |
| signChanges | 17591 | 9 | — | 0260-volume.js |
| polar | 17600 | 1 | — | 0260-volume.js |
| regionExpr | 17603 | 6 | — | 0260-volume.js |
| regionNumeric | 17611 | 10 | — | 0260-volume.js |
| regionDigits | 17622 | 1 | — | 0260-volume.js |
| regionExact | 17628 | 1 | — | 0260-volume.js |
| regionIntegral | 17631 | 9 | — | 0260-volume.js |
| aboutValue | 17641 | 1 | — | 0260-volume.js |
| computeVolume | 17644 | 32 | — | 0260-volume.js |
| encOffer | 17679 | 9 | — | 0260-volume.js |
| computeSurface | 17690 | 64 | — | 0260-volume.js |
| encD | 17777 | 1 | — | 0260-volume.js |
| encGrid | 17779 | 5 | — | 0260-volume.js |
| encParts | 17785 | 22 | — | 0260-volume.js |
| encEdge | 17809 | 14 | — | 0260-volume.js |
| nearSimples | 17824 | 12 | — | 0260-volume.js |
| nearSimple | 17836 | 1 | — | 0260-volume.js |
| shiftSq | 17838 | 1 | — | 0260-volume.js |
| encValues | 17840 | 1 | — | 0260-volume.js |
| encRound | 17842 | 39 | — | 0260-volume.js |
| encRect | 17883 | 33 | — | 0260-volume.js |
| encSum | 17918 | 28 | — | 0260-volume.js |
| encNumeric | 17948 | 6 | — | 0260-volume.js |
| encText | 17955 | 12 | — | 0260-volume.js |
| encExpr | 17969 | 13 | — | 0260-volume.js |
| encIntegral | 17984 | 20 | — | 0260-volume.js |
| encRegion | 18007 | 34 | — | 0260-volume.js |
| computeEnclosed | 18042 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18132 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18133 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18146 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18158 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18179 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18181 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18281 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18354 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18371 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18371 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18373 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18380 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18395 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18403 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18409 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18443 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18453 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18465 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18549 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18555 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18564 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18636 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18638 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18647 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18672 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18703 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18769 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18789 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18802 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18813 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18814 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18820 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18870 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18871 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18877 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18901 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18910 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18941 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18948 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18951 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18958 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18976 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18980 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19004 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19011 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19016 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19017 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19201 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19214 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19264 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19272 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19288 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19322 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19340 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19341 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19348 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19354 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19366 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19371 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19386 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19405 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19426 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19476 | 10 | — | 0290-3d-plot-1.js |
| labText | 19487 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19490 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19491 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19502 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19517 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19522 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19541 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19556 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19585 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19587 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19589 | 1 | — | 0290-3d-plot-1.js |
| digits | 19591 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19601 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19605 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19612 | 29 | — | 0290-3d-plot-1.js |
| digText | 19642 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19651 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19653 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19655 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19659 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19671 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19751 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19760 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19776 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19783 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19956 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19983 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20012 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20033 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20045 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20058 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20071 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20129 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20132 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20161 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20239 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20270 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20311 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20356 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20363 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20369 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20378 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20383 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20389 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20390 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20391 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20395 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20396 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20397 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20405 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20457 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20481 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20538 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20568 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20599 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20623 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20630 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20685 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20692 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20903 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20922 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20965 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20968 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20969 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20971 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20975 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20981 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21096 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21145 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21165 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21300 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21313 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21370 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21491 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21656 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21699 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21899 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21920 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21922 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21933 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21952 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21983 | 1 | — | 0310-3d-plot-3.js |
| pp | 21985 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21988 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21995 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22005 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22012 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22050 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22090 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22098 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22105 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22135 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22137 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22144 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22161 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22175 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22250 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22365 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22435 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22464 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22517 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22542 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22601 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22613 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22865 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22869 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23652 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23665 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23686 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23717 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23937 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23938 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23940 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23949 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23950 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23952 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23955 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23956 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23962 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23973 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23974 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23987 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24020 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24034 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24054 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24077 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24101 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24122 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24137 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24157 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24183 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24193 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24217 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24230 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24256 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24793 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24799 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24801 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24820 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24878 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24882 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24888 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24896 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24908 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25112 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25115 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25118 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25119 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25120 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25146 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25153 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25165 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25174 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25194 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25217 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25223 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25227 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25246 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25284 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25328 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25362 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25364 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25365 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25371 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25373 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25385 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25398 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25410 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25421 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25440 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25453 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25475 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25482 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25494 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25499 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25544 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25572 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25587 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25624 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25692 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25912 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25937 | 14 | — | 0380-user-definitions.js |
| noteNames | 25952 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25968 | 27 | — | 0380-user-definitions.js |
| renameDef | 25999 | 9 | — | 0380-user-definitions.js |
| defsNow | 26009 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26015 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26031 | 1 | — | 0380-user-definitions.js |
| openDefs | 26032 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26176 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26184 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26203 | 9 | — | 0390-exchange-rates.js |
| openRates | 26212 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26246 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26256 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26257 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26266 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26277 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26287 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26331 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26352 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26364 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26377 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26390 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26391 | 28 | — | 0400-history-search-selection.js |
| selKey | 26424 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26425 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26449 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26474 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26482 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26511 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26519 | 12 | — | 0400-history-search-selection.js |
| selMore | 26531 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26604 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26609 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26621 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26622 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26638 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26647 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26672 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26697 | 12 | — | 0410-memory-keys.js |
| showMemory | 26709 | 6 | — | 0410-memory-keys.js |
| memOp | 26721 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26738 | 3 | — | 0410-memory-keys.js |
| memAdd | 26741 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26792 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26809 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26819 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26825 | 5 | — | 0420-what-is-new.js |
| closeNews | 26832 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26833 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26878 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26901 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26902 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26905 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26916 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26918 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26947 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26957 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26962 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26971 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27021 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27023 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27039 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27048 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27057 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27075 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27097 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27115 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27124 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27141 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27144 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27150 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27159 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27169 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27180 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27204 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27225 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27226 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27240 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27246 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27252 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27267 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27371 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27378 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27406 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27412 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27421 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27428 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27437 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27442 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27447 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27448 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27449 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27458 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27463 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27474 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27481 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27505 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27508 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27525 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27556 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27563 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27566 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27569 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27573 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27584 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27603 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27822 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27840 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27842 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27850 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27853 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27862 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27869 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27876 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27904 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27905 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27909 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27921 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27935 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27997 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28030 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28121 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28134 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28167 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28230 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28232 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28268 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28277 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28280 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28280 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28283 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28285 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28286 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28295 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28296 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28297 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28299 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28301 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28314 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28320 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28323 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28324 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28328 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28389 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28399 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28409 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28512 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28587 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28637 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28710 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28750 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28755 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28761 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28819 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28826 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28828 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28848 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28849 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28850 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28852 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28855 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28856 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28902 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28917 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28921 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28927 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28933 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28979 | 1 | — | 0450-conversion.js |
| fuelFrom | 28980 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28983 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29002 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29004 | 5 | — | 0460-statistics-1.js |
| statNum | 29010 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29025 | 5 | — | 0460-statistics-1.js |
| statVal | 29034 | 4 | — | 0460-statistics-1.js |
| statPlain | 29046 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29057 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29069 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29081 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29094 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29101 | 4 | — | 0460-statistics-1.js |
| statMedian | 29111 | 1 | — | 0460-statistics-1.js |
| statSum | 29115 | 5 | — | 0460-statistics-1.js |
| statOne | 29121 | 17 | — | 0460-statistics-1.js |
| allSame | 29141 | 1 | — | 0460-statistics-1.js |
| statLine | 29144 | 17 | — | 0460-statistics-1.js |
| statR2 | 29163 | 10 | — | 0460-statistics-1.js |
| statModels | 29174 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29293 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29303 | 14 | — | 0460-statistics-1.js |
| slipKey | 29345 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29347 | 155 | — | 0460-statistics-1.js |
| importDecode | 29517 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29534 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29555 | 7 | — | 0460-statistics-1.js |
| importParse | 29563 | 33 | — | 0460-statistics-1.js |
| importFailText | 29596 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29607 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29622 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29697 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29721 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29727 | 2 | — | 0460-statistics-1.js |
| noteWord | 29731 | 1 | — | 0460-statistics-1.js |
| noteUses | 29733 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29747 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30418 | 9 | — | 0460-statistics-1.js |
| DISTS | 30428 | 7 | — | 0460-statistics-1.js |
| distCheck | 30437 | 7 | — | 0460-statistics-1.js |
| distPdf | 30445 | 14 | — | 0460-statistics-1.js |
| distMoments | 30480 | 7 | — | 0470-statistics-2.js |
| distRange | 30487 | 8 | — | 0470-statistics-2.js |
| distExpr | 30501 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30518 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30561 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30589 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30605 | 8 | — | 0470-statistics-2.js |
| tickNum | 30613 | 1 | — | 0470-statistics-2.js |
| binStep | 30617 | 10 | — | 0470-statistics-2.js |
| statPoly | 30628 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30649 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30651 | 1 | — | 0470-statistics-2.js |
| statsNow | 30657 | 1 | — | 0470-statistics-2.js |
| statsWith | 30664 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30676 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30699 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30713 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31451 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31838 | 1 | — | 0480-tools-1.js |
| toolMatches | 31839 | 6 | — | 0480-tools-1.js |
| toolTexts | 31850 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31863 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31872 | 4 | — | 0480-tools-1.js |
| toolMoment | 31881 | 1 | — | 0480-tools-1.js |
| toolCopy | 31882 | 1 | — | 0480-tools-1.js |
| toolKeep | 31883 | 1 | — | 0480-tools-1.js |
| toolMemo | 31885 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31886 | 1 | — | 0480-tools-1.js |
| itApi | 31887 | 8 | — | 0480-tools-1.js |
| loadCAD | 31896 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31902 | 4 | — | 0480-tools-1.js |
| cadApi | 31906 | 12 | — | 0480-tools-1.js |
| openCAD | 31918 | 4 | — | 0480-tools-1.js |
| pickCad | 31924 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31949 | 8 | — | 0480-tools-1.js |
| cadArrived | 31957 | 26 | — | 0480-tools-1.js |
| loadAR | 31984 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31987 | 4 | — | 0480-tools-1.js |
| arApi | 31993 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32000 | 3 | — | 0480-tools-1.js |
| loadTech | 32006 | 4 | — | 0480-tools-1.js |
| jsonOf | 32010 | 1 | — | 0480-tools-1.js |
| techApi | 32011 | 23 | — | 0480-tools-1.js |
| openTech | 32034 | 3 | — | 0480-tools-1.js |
| addToolLine | 32039 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32053 | 1 | — | 0480-tools-1.js |
| itKindOf | 32058 | 15 | — | 0480-tools-1.js |
| itWork | 32073 | 4 | — | 0480-tools-1.js |
| itPreview | 32078 | 8 | — | 0480-tools-1.js |
| itCommit | 32087 | 8 | — | 0480-tools-1.js |
| updateItBand | 32098 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32114 | 3 | — | 0480-tools-1.js |
| useTool | 32117 | 11 | — | 0480-tools-1.js |
| toolRow | 32128 | 5 | — | 0480-tools-1.js |
| openTools | 32133 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32199 | 2 | — | 0480-tools-1.js |
| PV | 32202 | 23 | — | 0480-tools-1.js |
| PHYS | 32227 | 144 | — | 0480-tools-1.js |
| sigDigits | 32372 | 8 | — | 0480-tools-1.js |
| sigRound | 32382 | 13 | — | 0480-tools-1.js |
| unitShow | 32396 | 1 | — | 0480-tools-1.js |
| supNum | 32397 | 1 | — | 0480-tools-1.js |
| unitDim | 32400 | 8 | — | 0480-tools-1.js |
| physValue | 32410 | 14 | — | 0480-tools-1.js |
| physParse | 32425 | 6 | — | 0480-tools-1.js |
| physSolve | 32432 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32473 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32674 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32675 | 1 | — | 0480-tools-1.js |
| prRng | 32678 | 5 | — | 0480-tools-1.js |
| prGcd | 32683 | 1 | — | 0480-tools-1.js |
| prQ | 32684 | 1 | — | 0480-tools-1.js |
| prQtext | 32685 | 1 | — | 0480-tools-1.js |
| prPoly | 32688 | 9 | — | 0480-tools-1.js |
| prMake | 32698 | 75 | — | 0480-tools-1.js |
| prSteps | 32774 | 1 | — | 0480-tools-1.js |
| prAsk | 32775 | 6 | — | 0480-tools-1.js |
| prAnswer | 32782 | 8 | — | 0480-tools-1.js |
| prParts | 32791 | 7 | — | 0480-tools-1.js |
| prJudge | 32799 | 23 | — | 0480-tools-1.js |
| prHint | 32823 | 11 | — | 0480-tools-1.js |
| prRedo | 32834 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32835 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32836 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32840 | 2 | — | 0480-tools-1.js |
| prIsIT | 32842 | 1 | — | 0480-tools-1.js |
| prSub | 32843 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32844 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32845 | 76 | — | 0480-tools-1.js |
| prAskIT | 32921 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32947 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32959 | 18 | — | 0480-tools-1.js |
| prHintIT | 32978 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33006 | 32 | — | 0480-tools-1.js |
| itGoName | 33154 | 6 | — | 0490-tools-2.js |
| itGo | 33160 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33165 | 23 | — | 0490-tools-2.js |
| openITIndex | 33188 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33202 | 13 | — | 0490-tools-2.js |
| prPrint | 33215 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33225 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33335 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33419 | 1 | — | 0490-tools-2.js |
| cardOf | 33428 | 1 | — | 0490-tools-2.js |
| levelName | 33429 | 1 | — | 0490-tools-2.js |
| openLearn | 33430 | 30 | — | 0490-tools-2.js |
| cardGraph | 33461 | 34 | — | 0490-tools-2.js |
| cardExample | 33499 | 18 | — | 0490-tools-2.js |
| cardSection | 33517 | 1 | — | 0490-tools-2.js |
| symLearned | 33534 | 1 | — | 0490-tools-2.js |
| symDictInto | 33535 | 26 | — | 0490-tools-2.js |
| symExample | 33565 | 7 | — | 0490-tools-2.js |
| symSlider | 33573 | 25 | — | 0490-tools-2.js |
| openSymCard | 33599 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33626 | 33 | — | 0490-tools-2.js |
| openCard | 33660 | 34 | — | 0490-tools-2.js |
| autoArgs | 33695 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33705 | 27 | — | 0490-tools-2.js |
| keyWhere | 33736 | 8 | — | 0490-tools-2.js |
| howShown | 33744 | 1 | — | 0490-tools-2.js |
| howGo | 33745 | 1 | — | 0490-tools-2.js |
| howRow | 33746 | 9 | — | 0490-tools-2.js |
| cardForLine | 33756 | 24 | — | 0490-tools-2.js |
| cardKeys | 33781 | 1 | — | 0490-tools-2.js |
| cardHow | 33786 | 7 | — | 0490-tools-2.js |
| lsE | 33794 | 1 | — | 0490-tools-2.js |
| lsS | 33795 | 1 | — | 0490-tools-2.js |
| ownText | 33797 | 1 | — | 0490-tools-2.js |
| lessonFill | 33808 | 10 | — | 0490-tools-2.js |
| prHow | 33820 | 1 | — | 0490-tools-2.js |
| unitSheet | 33823 | 10 | — | 0490-tools-2.js |
| newestLine | 33836 | 1 | — | 0490-tools-2.js |
| openToolId | 33837 | 1 | — | 0490-tools-2.js |
| open3dTry | 33838 | 7 | — | 0490-tools-2.js |
| needLine | 33845 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33846 | 36 | — | 0490-tools-2.js |
| openAppCard | 33882 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33901 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33906 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33914 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33926 | 8 | — | 0500-lists.js |
| openLists | 33934 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33944 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34011 | 2 | — | 0510-result-actions.js |
| copyActs | 34013 | 1 | — | 0510-result-actions.js |
| valueSheet | 34014 | 6 | — | 0510-result-actions.js |
| resultSheet | 34028 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34041 | 7 | — | 0510-result-actions.js |
| keepResult | 34055 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34228 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34433 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34470 | 11 | — | 0520-settings.js |
| fitBar | 34487 | 8 | — | 0520-settings.js |
| fitEntry | 34505 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34521 | 10 | — | 0520-settings.js |
| precisionSheet | 34532 | 14 | — | 0520-settings.js |
| cycle | 34546 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34572 | 5 | — | 0530-about.js |
| shareApp | 34578 | 6 | — | 0530-about.js |
| sendFeedback | 34586 | 9 | — | 0530-about.js |
| openAbout | 34595 | 51 | — | 0530-about.js |
| loadLicenses | 34647 | 10 | — | 0530-about.js |
| openLicenses | 34657 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34687 | 1 | — | 0540-pro.js |
| proPrompt | 34693 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34730 | 5 | — | 0540-pro.js |
| openTerms | 34738 | 1 | — | 0540-pro.js |
| cautionLine | 34744 | 4 | — | 0540-pro.js |
| joinSentences | 34749 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34754 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34766 | 1 | — | 0540-pro.js |
| PRO_LINE | 34768 | 24 | — | 0540-pro.js |
| PRO_INFO | 34793 | 32 | — | 0540-pro.js |
| proFeatures | 34829 | 7 | — | 0540-pro.js |
| proIco | 34859 | 6 | — | 0540-pro.js |
| freeFeatures | 34866 | 6 | — | 0540-pro.js |
| openPro | 34872 | 7 | — | 0540-pro.js |
| proStrip | 34883 | 18 | — | 0540-pro.js |
| fillPro | 34901 | 78 | — | 0540-pro.js |
| buyPro | 34979 | 4 | — | 0540-pro.js |
| restorePro | 34983 | 5 | — | 0540-pro.js |
| proChanged | 34989 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35005 | 30 | — | 0550-export.js |
| plainNumber | 35040 | 4 | — | 0550-export.js |
| clearHistImport | 35052 | 4 | histImport | 0550-export.js |
| importHistory | 35056 | 6 | histImport | 0550-export.js |
| csvContext | 35077 | 6 | — | 0550-export.js |
| readContext | 35083 | 13 | — | 0550-export.js |
| mapSnapshot | 35096 | 1 | — | 0550-export.js |
| fitFormOk | 35101 | 1 | — | 0550-export.js |
| histArith | 35107 | 28 | — | 0550-export.js |
| histValueOk | 35135 | 1 | — | 0550-export.js |
| histDec | 35143 | 1 | — | 0550-export.js |
| histKindCell | 35151 | 1 | — | 0550-export.js |
| histValueCell | 35158 | 1 | — | 0550-export.js |
| histSolFits | 35161 | 9 | — | 0550-export.js |
| histValueFits | 35173 | 21 | — | 0550-export.js |
| histToolFromFile | 35198 | 15 | — | 0550-export.js |
| histKeyExpr | 35214 | 1 | — | 0550-export.js |
| histFromComma | 35216 | 7 | — | 0550-export.js |
| histFromFile | 35227 | 6 | — | 0550-export.js |
| histExprFromFile | 35236 | 4 | — | 0550-export.js |
| histMinute | 35242 | 1 | — | 0550-export.js |
| histFileSame | 35255 | 23 | — | 0550-export.js |
| histAnswerKey | 35281 | 6 | — | 0550-export.js |
| histSameLine | 35290 | 2 | — | 0550-export.js |
| renumberRead | 35296 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35311 | 6 | — | 0550-export.js |
| parseHistoryFile | 35318 | 91 | — | 0550-export.js |
| histCsvKey | 35434 | 1 | — | 0550-export.js |
| readHistoryFile | 35443 | 85 | histPinned | 0550-export.js |
| historyFileText | 35532 | 1 | — | 0550-export.js |
| exportHistory | 35535 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35566 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35571 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35579 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35589 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35595 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35604 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35622 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35652 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35675 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35682 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35717 | 7 | — | 0570-back-pause.js |
| resetKeys | 35728 | 5 | — | 0570-back-pause.js |
| resetSheet | 35733 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35758 | 12 | — | 0570-back-pause.js |
| undoReady | 35772 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35776 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35778 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35781 | 7 | — | 0570-back-pause.js |
| resetAll | 35788 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35818 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35827 | 23 | — | 0570-back-pause.js |
| defsOf | 35850 | 1 | — | 0570-back-pause.js |
| namesGone | 35852 | 10 | — | 0570-back-pause.js |
| putBackLater | 35865 | 7 | — | 0570-back-pause.js |
| lostSheet | 35874 | 10 | — | 0570-back-pause.js |
| resetUndo | 35884 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35945 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35954 | 4 | — | 0570-back-pause.js |
| plainObj | 35958 | 1 | — | 0570-back-pause.js |
| keptInner | 35960 | 1 | — | 0570-back-pause.js |
| nameOk | 35962 | 1 | — | 0570-back-pause.js |
| textOk | 35963 | 1 | — | 0570-back-pause.js |
| defVarOk | 35964 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35965 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35968 | 2 | — | 0570-back-pause.js |
| backupValue | 35971 | 57 | — | 0570-back-pause.js |
| backupCheck | 36031 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36080 | 4 | — | 0570-back-pause.js |
| utf8Size | 36105 | 10 | — | 0570-back-pause.js |
| megabytes | 36115 | 1 | — | 0570-back-pause.js |
| groupedInt | 36116 | 1 | — | 0570-back-pause.js |
| backupOver | 36118 | 35 | — | 0570-back-pause.js |
| backupData | 36154 | 24 | — | 0570-back-pause.js |
| backupExport | 36178 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36215 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36229 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36247 | 13 | — | 0570-back-pause.js |
| backupArrived | 36261 | 7 | — | 0570-back-pause.js |
| backupSheet | 36269 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36299 | 1 | — | 0570-back-pause.js |
| defineEach | 36301 | 12 | — | 0570-back-pause.js |
| backupApply | 36313 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36364 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36365 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36398 | 3 | — | 0580-boot.js |
| activeSkin | 36401 | 1 | — | 0580-boot.js |
| skinFace | 36403 | 6 | — | 0580-boot.js |
| openSettingAt | 36410 | 8 | — | 0580-boot.js |
| openThemes | 36419 | 5 | — | 0580-boot.js |
| closeSkinTip | 36429 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36430 | 21 | skinTip | 0580-boot.js |
| tellBars | 36454 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36464 | 7 | — | 0580-boot.js |
| addKeyHint | 36472 | 4 | — | 0580-boot.js |
| syncKeyHints | 36476 | 6 | — | 0580-boot.js |
| fitKeyHints | 36484 | 13 | — | 0580-boot.js |
| applyTheme | 36498 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36529 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36553 | 20 | — | 0580-boot.js |
| chooseLanguage | 36576 | 5 | — | 0580-boot.js |
| langAutoLabel | 36582 | 5 | — | 0580-boot.js |
| langAutoNote | 36587 | 1 | — | 0580-boot.js |
| setLanguage | 36588 | 25 | — | 0580-boot.js |
| boot | 36637 | 28 | — | 0580-boot.js |
| startupMark | 36670 | 8 | — | 0580-boot.js |
| startEngine | 36678 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
