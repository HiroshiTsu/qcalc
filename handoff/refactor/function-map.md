# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,930、ページの関数の一番上の関数 1,777、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24540 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32627 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31638 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25957 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5689 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24284 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33519 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27406 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29439 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14623 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36362 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17986 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26616 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23369 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9631 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20675 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34657 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22362 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21447 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18209 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23161 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12064 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31234 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27778 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18773 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34354 | 146 | tools | 0480-tools-1.js |
| revShells | 17465 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17729 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5005 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15327 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12233 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1858 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2853 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29676 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1680 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11373 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1865 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2358 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27959 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8747 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2820 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28072 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31510 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1862 | 57 | 2 | keepLine, releaseKept |
| histSel | 1840 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1867 | 8 | 2 | liveCell, liveCellOff |
| page | 2149 | 7 | 2 | setPage, settingsChanged |
| sugData | 13375 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1842 | 5 | 2 | memAdd, memOp |
| backupTip | 38551 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1840 | 4 | 2 | closeNews, showNews |
| fromBand | 1868 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5618 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5618 | 3 | 2 | commit, commitWork |
| skinTip | 38616 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1840 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1867 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1938 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 930 | 1 | 2 | openSettings, saveSettings |
| livePending | 1866 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5618 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12722 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13375 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37254 | 1 | 2 | clearHistImport, importHistory |
| S | 898 | 81 | 1 | openSettings |
| NF | 962 | 46 | 1 | applyNumFmt |
| commaMode | 962 | 30 | 1 | applyNumFmt |
| engineReady | 3566 | 11 | 1 | startEngine |
| ansNos | 1698 | 10 | 1 | setAnsNos |
| PRO | 1241 | 6 | 1 | proChanged |
| keysFolded | 2402 | 6 | 1 | foldKeys |
| rpnKeys | 2313 | 5 | 1 | buildKeypad |
| dualKeys | 2358 | 5 | 1 | applyDualKeys |
| histTouching | 1881 | 4 | 1 | histTouchEnd |
| digitsSeen | 28861 | 4 | 1 | digitsMark |
| histReveal | 1871 | 3 | 1 | revealHistLine |
| pinch | 1998 | 3 | 1 | bindPinch |
| engineName | 36768 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1866 | 2 | 1 | showPreview |
| progEl | 2530 | 2 | 1 | progBand |
| rpnEl | 2730 | 2 | 1 | rpnPaint |
| previewTimer | 3566 | 2 | 1 | exprChanged |
| busyTimer | 5618 | 2 | 1 | commitWork |
| flashTimer | 5983 | 2 | 1 | flashRecorded |
| iRad | 15733 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 827 | 1 | — | 0040-settings.js |
| clampText | 828 | 1 | — | 0040-settings.js |
| textFactor | 829 | 1 | — | 0040-settings.js |
| textScale | 830 | 1 | — | 0040-settings.js |
| histScale | 831 | 1 | — | 0040-settings.js |
| wrapMode | 839 | 1 | — | 0040-settings.js |
| wrapChars | 840 | 1 | — | 0040-settings.js |
| applyWrap | 841 | 5 | — | 0040-settings.js |
| applyTextSize | 850 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 866 | 5 | refitT | 0040-settings.js |
| setTextFactor | 873 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 944 | 4 | — | 0050-number-format.js |
| localeFormat | 951 | 11 | — | 0050-number-format.js |
| groupLike | 969 | 14 | — | 0050-number-format.js |
| applyNumFmt | 984 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1016 | 14 | — | 0050-number-format.js |
| isDigit | 1030 | 1 | — | 0050-number-format.js |
| ungroupDots | 1036 | 5 | — | 0050-number-format.js |
| unApart | 1044 | 1 | — | 0050-number-format.js |
| toInternal | 1045 | 12 | — | 0050-number-format.js |
| basedPoint | 1058 | 1 | — | 0050-number-format.js |
| toDisplay | 1063 | 1 | — | 0050-number-format.js |
| answerDisplay | 1065 | 1 | — | 0050-number-format.js |
| withSigns | 1066 | 7 | — | 0050-number-format.js |
| displayed | 1073 | 8 | — | 0050-number-format.js |
| mathSource | 1098 | 13 | — | 0050-number-format.js |
| commaMath | 1112 | 17 | — | 0050-number-format.js |
| decSign | 1130 | 1 | — | 0050-number-format.js |
| digitSpaces | 1142 | 27 | — | 0050-number-format.js |
| groupedRun | 1172 | 11 | — | 0050-number-format.js |
| barsProblem | 1186 | 5 | — | 0050-number-format.js |
| formatProblem | 1192 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1242 | 8 | — | 0060-pro.js |
| proOffered | 1250 | 1 | — | 0060-pro.js |
| hasPro | 1251 | 1 | — | 0060-pro.js |
| proGate | 1322 | 6 | — | 0060-pro.js |
| maxPrecision | 1328 | 1 | — | 0060-pro.js |
| try3dLeft | 1338 | 4 | — | 0060-pro.js |
| can3d | 1342 | 1 | — | 0060-pro.js |
| may3d | 1344 | 1 | — | 0060-pro.js |
| open3dOk | 1346 | 6 | — | 0060-pro.js |
| startTry3d | 1352 | 6 | — | 0060-pro.js |
| endTry3d | 1359 | 7 | — | 0060-pro.js |
| showTry3d | 1366 | 1 | — | 0060-pro.js |
| trycadLeft | 1371 | 1 | — | 0060-pro.js |
| trycadMark | 1375 | 1 | — | 0060-pro.js |
| trycadWasOn | 1376 | 1 | — | 0060-pro.js |
| cadOk | 1377 | 12 | — | 0060-pro.js |
| endTrycad | 1389 | 6 | — | 0060-pro.js |
| left3d | 1397 | 6 | — | 0060-pro.js |
| reviewApi | 1427 | 4 | — | 0060-pro.js |
| reviewRec | 1431 | 1 | — | 0060-pro.js |
| installTime | 1439 | 6 | — | 0060-pro.js |
| reviewWhy | 1446 | 22 | — | 0060-pro.js |
| reviewMoment | 1469 | 6 | — | 0060-pro.js |
| askReview | 1475 | 6 | — | 0060-pro.js |
| reviewNote | 1481 | 1 | — | 0060-pro.js |
| noteUse | 1487 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1492 | 9 | — | 0060-pro.js |
| reviewDone | 1502 | 7 | — | 0060-pro.js |
| decimalsOnly | 1516 | 1 | — | 0060-pro.js |
| withFraction | 1518 | 1 | — | 0060-pro.js |
| optsFor | 1519 | 4 | — | 0060-pro.js |
| addNotes | 1526 | 4 | — | 0060-pro.js |
| exactBeside | 1533 | 4 | — | 0060-pro.js |
| plainerForms | 1537 | 18 | — | 0060-pro.js |
| engineOpts | 1555 | 7 | — | 0060-pro.js |
| timeLimit | 1585 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1603 | 14 | — | 0070-history.js |
| histLineCheck | 1645 | 16 | — | 0070-history.js |
| validAnsNo | 1661 | 1 | — | 0070-history.js |
| histNoOf | 1679 | 1 | — | 0070-history.js |
| numberLines | 1682 | 6 | histNo | 0070-history.js |
| ansSkip | 1697 | 1 | — | 0070-history.js |
| setAnsNos | 1706 | 4 | ansNos | 0070-history.js |
| ansOf | 1712 | 13 | — | 0070-history.js |
| ansFollowHistory | 1727 | 9 | — | 0070-history.js |
| ansOfNow | 1737 | 7 | — | 0070-history.js |
| keepAsAns | 1746 | 15 | — | 0070-history.js |
| ansAgain | 1761 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1784 | 6 | — | 0070-history.js |
| ansNowAt | 1791 | 6 | — | 0070-history.js |
| toAsk | 1812 | 1 | — | 0070-history.js |
| askUses | 1813 | 16 | — | 0070-history.js |
| saveHistoryNow | 1830 | 1 | — | 0070-history.js |
| trimHistory | 1833 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1892 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1898 | 1 | — | 0080-elements-1.js |
| histUser | 1899 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1900 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1926 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1941 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1952 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1974 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1980 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1999 | 1 | — | 0080-elements-1.js |
| pinchApply | 2002 | 9 | — | 0080-elements-1.js |
| freezeLong | 2015 | 9 | — | 0080-elements-1.js |
| thawLong | 2024 | 1 | — | 0080-elements-1.js |
| bindPinch | 2025 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2135 | 1 | — | 0080-elements-1.js |
| makeKey | 2174 | 46 | — | 0080-elements-1.js |
| bindPress | 2223 | 25 | — | 0080-elements-1.js |
| openVarPop | 2251 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2263 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2269 | 1 | — | 0080-elements-1.js |
| symPage | 2273 | 23 | — | 0080-elements-1.js |
| symFields | 2297 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2314 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2360 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2383 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2384 | 12 | — | 0080-elements-1.js |
| foldKeys | 2403 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2419 | 35 | — | 0080-elements-1.js |
| setPage | 2454 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2467 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2480 | 9 | — | 0080-elements-1.js |
| progOn | 2500 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2501 | 4 | — | 0080-elements-1.js |
| progType | 2506 | 7 | — | 0080-elements-1.js |
| progInt | 2514 | 5 | — | 0080-elements-1.js |
| progParts | 2519 | 11 | — | 0080-elements-1.js |
| progBand | 2531 | 10 | progEl | 0080-elements-1.js |
| progSave | 2541 | 1 | — | 0080-elements-1.js |
| rpnClean | 2557 | 10 | — | 0080-elements-1.js |
| rpnItem | 2568 | 8 | — | 0080-elements-1.js |
| rpnLine | 2577 | 1 | — | 0080-elements-1.js |
| rpnFill | 2579 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2586 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2593 | 1 | — | 0080-elements-1.js |
| rpnSave | 2595 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2596 | 1 | — | 0080-elements-1.js |
| rpnKey | 2600 | 7 | — | 0080-elements-1.js |
| rpnArg | 2610 | 14 | — | 0080-elements-1.js |
| rpnWork | 2627 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2637 | 1 | — | 0080-elements-1.js |
| rpnTake | 2638 | 16 | — | 0080-elements-1.js |
| rpnOp | 2654 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2679 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2690 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2701 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2707 | 7 | — | 0080-elements-1.js |
| rpnShown | 2718 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2731 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2760 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2763 | 6 | — | 0080-elements-1.js |
| progRefresh | 2770 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2775 | 37 | — | 0080-elements-1.js |
| offerUndo | 2821 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2826 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2844 | 6 | — | 0080-elements-1.js |
| nfOpts | 2854 | 1 | — | 0080-elements-1.js |
| tgt | 2858 | 1 | — | 0080-elements-1.js |
| boxed | 2858 | 1 | — | 0080-elements-1.js |
| targetChanged | 2861 | 1 | — | 0080-elements-1.js |
| boxSelected | 2863 | 1 | — | 0080-elements-1.js |
| insert | 2866 | 34 | — | 0080-elements-1.js |
| naturalKey | 2905 | 17 | — | 0080-elements-1.js |
| naturalMove | 2924 | 11 | — | 0080-elements-1.js |
| mlOn | 2943 | 1 | — | 0080-elements-1.js |
| mlSetup | 2954 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2985 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2987 | 1 | — | 0080-elements-1.js |
| mlFromField | 2991 | 22 | — | 0080-elements-1.js |
| mlPlain | 3013 | 5 | — | 0080-elements-1.js |
| mlChanged | 3020 | 9 | — | 0080-elements-1.js |
| mlText | 3029 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3030 | 2 | — | 0080-elements-1.js |
| mlWords | 3033 | 5 | — | 0080-elements-1.js |
| mlInsert | 3039 | 14 | — | 0080-elements-1.js |
| mlAction | 3054 | 8 | — | 0080-elements-1.js |
| action | 3062 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3152 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3271 | 14 | — | 0080-elements-1.js |
| autosize | 3285 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3307 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3314 | 15 | — | 0080-elements-1.js |
| revealX | 3329 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3352 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3387 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3388 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3424 | 1 | — | 0086-key-modes.js |
| kmParen | 3426 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3432 | 5 | — | 0086-key-modes.js |
| kmBuild | 3437 | 12 | — | 0086-key-modes.js |
| kmTitle | 3449 | 1 | — | 0086-key-modes.js |
| kmChoose | 3450 | 5 | — | 0086-key-modes.js |
| kmSet | 3455 | 4 | — | 0086-key-modes.js |
| kmSync | 3460 | 22 | — | 0086-key-modes.js |
| kmLeave | 3483 | 1 | — | 0086-key-modes.js |
| focusExpr | 3484 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3498 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3517 | 9 | — | 0090-elements-2.js |
| givenExpr | 3533 | 23 | — | 0090-elements-2.js |
| normalizeField | 3556 | 7 | — | 0090-elements-2.js |
| noteField | 3573 | 9 | — | 0090-elements-2.js |
| stepField | 3582 | 13 | — | 0090-elements-2.js |
| syncTyping | 3597 | 1 | — | 0090-elements-2.js |
| exprChanged | 3598 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3619 | 1 | — | 0090-elements-2.js |
| asRead | 3620 | 1 | — | 0090-elements-2.js |
| treeProblem | 3622 | 23 | — | 0090-elements-2.js |
| isOpen | 3646 | 1 | — | 0090-elements-2.js |
| updateMathView | 3650 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3683 | 9 | — | 0090-elements-2.js |
| mathMarks | 3695 | 9 | — | 0090-elements-2.js |
| naturalSource | 3708 | 8 | — | 0090-elements-2.js |
| revealAt | 3716 | 10 | — | 0090-elements-2.js |
| revealIn | 3727 | 5 | — | 0090-elements-2.js |
| inputNotes | 3777 | 72 | — | 0090-elements-2.js |
| withNotes | 3851 | 10 | — | 0090-elements-2.js |
| previewFor | 3863 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3888 | 9 | — | 0090-elements-2.js |
| previewRefs | 3900 | 9 | — | 0090-elements-2.js |
| runPreview | 3909 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3948 | 17 | — | 0090-elements-2.js |
| resultOf | 3967 | 1 | — | 0090-elements-2.js |
| shownText | 3968 | 6 | — | 0090-elements-2.js |
| displayResult | 3974 | 7 | — | 0090-elements-2.js |
| copyResultText | 3983 | 5 | — | 0090-elements-2.js |
| latexOf | 3991 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4025 | 20 | — | 0090-elements-2.js |
| ungroupText | 4047 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4053 | 4 | — | 0090-elements-2.js |
| resultText | 4057 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4068 | 40 | — | 0090-elements-2.js |
| supText | 4121 | 1 | — | 0090-elements-2.js |
| topApprox | 4123 | 13 | — | 0090-elements-2.js |
| answerWords | 4139 | 6 | — | 0090-elements-2.js |
| resultLines | 4146 | 7 | — | 0090-elements-2.js |
| hasUnits | 4154 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4160 | 7 | — | 0090-elements-2.js |
| numberNodes | 4170 | 41 | — | 0090-elements-2.js |
| plainInto | 4212 | 14 | — | 0090-elements-2.js |
| groupText | 4232 | 14 | — | 0090-elements-2.js |
| mathWords | 4250 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4314 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4345 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4382 | 7 | — | 0090-elements-2.js |
| showResult | 4389 | 20 | — | 0090-elements-2.js |
| showReply | 4409 | 1 | — | 0090-elements-2.js |
| fitLines | 4412 | 33 | — | 0090-elements-2.js |
| isMathWord | 4448 | 1 | — | 0090-elements-2.js |
| mathResult | 4451 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4662 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4663 | 6 | — | 0090-elements-2.js |
| argName | 4749 | 8 | — | 0090-elements-2.js |
| argNames | 4757 | 1 | — | 0090-elements-2.js |
| kindText | 4758 | 7 | — | 0090-elements-2.js |
| localMessage | 4767 | 16 | — | 0090-elements-2.js |
| sayable | 4791 | 1 | — | 0090-elements-2.js |
| POLE | 4792 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4793 | 1 | — | 0090-elements-2.js |
| typedCall | 4795 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4799 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4810 | 1 | — | 0100-giac-1.js |
| casKind | 4814 | 4 | — | 0100-giac-1.js |
| lateReply | 4818 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4820 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4833 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4834 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4844 | 7 | — | 0100-giac-1.js |
| casHint | 4852 | 13 | — | 0100-giac-1.js |
| casLoad | 4868 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4872 | 9 | — | 0100-giac-1.js |
| casFailText | 4883 | 1 | — | 0100-giac-1.js |
| casPlain | 4890 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4891 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4896 | 6 | — | 0100-giac-1.js |
| casChecks | 4905 | 1 | — | 0100-giac-1.js |
| casSame | 4906 | 1 | — | 0100-giac-1.js |
| casClose | 4906 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4907 | 1 | — | 0100-giac-1.js |
| casCheck | 4907 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4914 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4944 | 21 | — | 0100-giac-1.js |
| casAngled | 4970 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4976 | 16 | — | 0100-giac-1.js |
| casSigned | 4995 | 9 | — | 0100-giac-1.js |
| casTry | 5005 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5153 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5176 | 64 | — | 0100-giac-1.js |
| whyNone | 5241 | 6 | — | 0100-giac-1.js |
| topArgs | 5248 | 10 | — | 0100-giac-1.js |
| orderNote | 5260 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5263 | 1 | — | 0100-giac-1.js |
| engineForm | 5264 | 1 | — | 0100-giac-1.js |
| exactAgain | 5275 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5286 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5324 | 15 | — | 0100-giac-1.js |
| quantityName | 5339 | 1 | — | 0100-giac-1.js |
| dimText | 5341 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5353 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5363 | 11 | — | 0100-giac-1.js |
| targetOf | 5374 | 19 | — | 0100-giac-1.js |
| dimSum | 5394 | 1 | — | 0100-giac-1.js |
| powersOf | 5395 | 1 | — | 0100-giac-1.js |
| sourceOf | 5397 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5416 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5417 | 1 | — | 0100-giac-1.js |
| otherKind | 5418 | 1 | — | 0100-giac-1.js |
| nearKind | 5421 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5471 | 25 | — | 0100-giac-1.js |
| showPreview | 5504 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5516 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5517 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5518 | 36 | — | 0100-giac-1.js |
| inchHint | 5557 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5571 | 1 | — | 0100-giac-1.js |
| symbolNote | 5574 | 21 | — | 0100-giac-1.js |
| inNote | 5596 | 4 | — | 0100-giac-1.js |
| inchNote | 5600 | 10 | — | 0100-giac-1.js |
| cutMessage | 5611 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5633 | 1 | — | 0100-giac-1.js |
| fieldStep | 5634 | 1 | — | 0100-giac-1.js |
| later | 5635 | 1 | — | 0100-giac-1.js |
| waits | 5636 | 1 | — | 0100-giac-1.js |
| commit | 5657 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5676 | 7 | — | 0100-giac-1.js |
| exactCame | 5686 | 3 | — | 0100-giac-1.js |
| commitWork | 5689 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5975 | 1 | — | 0100-giac-1.js |
| keptStale | 5976 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5980 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5984 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5994 | 12 | — | 0100-giac-1.js |
| keepLine | 6006 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6047 | 20 | — | 0100-giac-1.js |
| releaseKept | 6069 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6101 | 1 | — | 0100-giac-1.js |
| keptCut | 6108 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6159 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6184 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6216 | 16 | — | 0100-giac-1.js |
| definitionMade | 6232 | 27 | — | 0100-giac-1.js |
| setInput | 6259 | 12 | — | 0100-giac-1.js |
| hasAns | 6277 | 1 | — | 0110-giac-2.js |
| ansResolved | 6278 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6299 | 7 | — | 0110-giac-2.js |
| announce | 6331 | 7 | — | 0110-giac-2.js |
| formBoxes | 6364 | 1 | — | 0110-giac-2.js |
| cfRow | 6366 | 1 | — | 0110-giac-2.js |
| cfCol | 6367 | 1 | — | 0110-giac-2.js |
| cfOp | 6368 | 1 | — | 0110-giac-2.js |
| cfBig | 6369 | 1 | — | 0110-giac-2.js |
| cfT | 6370 | 1 | — | 0110-giac-2.js |
| cfLbl | 6371 | 1 | — | 0110-giac-2.js |
| textWidth | 6471 | 1 | — | 0110-giac-2.js |
| cfTeX | 6473 | 1 | — | 0110-giac-2.js |
| renderTeX | 6474 | 4 | — | 0110-giac-2.js |
| scanBox | 6482 | 11 | — | 0110-giac-2.js |
| boxText | 6494 | 5 | — | 0110-giac-2.js |
| asUnknown | 6502 | 5 | — | 0110-giac-2.js |
| formUnknown | 6510 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6512 | 9 | — | 0110-giac-2.js |
| formVar | 6522 | 5 | — | 0110-giac-2.js |
| formValue | 6527 | 10 | — | 0110-giac-2.js |
| eqNames | 6538 | 4 | — | 0110-giac-2.js |
| countEq | 6542 | 1 | — | 0110-giac-2.js |
| formProblems | 6544 | 36 | — | 0110-giac-2.js |
| formMissing | 6581 | 9 | — | 0110-giac-2.js |
| openForm | 6591 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6714 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6776 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6800 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6850 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6854 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6889 | 7 | — | 0110-giac-2.js |
| showCellPos | 6896 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6901 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6930 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6940 | 1 | — | 0110-giac-2.js |
| buildEquations | 6941 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6975 | 2 | — | 0110-giac-2.js |
| removeEquation | 6977 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6988 | 6 | — | 0110-giac-2.js |
| eqSide | 6995 | 5 | — | 0110-giac-2.js |
| solveExpr | 7000 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7014 | 4 | — | 0110-giac-2.js |
| closeForm | 7018 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7030 | 4 | — | 0110-giac-2.js |
| focusBox | 7037 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7046 | 11 | — | 0110-giac-2.js |
| formEnter | 7060 | 17 | — | 0110-giac-2.js |
| formChanged | 7077 | 68 | — | 0110-giac-2.js |
| revealResult | 7149 | 14 | — | 0110-giac-2.js |
| formInsert | 7164 | 17 | — | 0110-giac-2.js |
| formCalculate | 7181 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7214 | 8 | — | 0110-giac-2.js |
| formRestore | 7222 | 8 | — | 0110-giac-2.js |
| formRemember | 7231 | 19 | — | 0110-giac-2.js |
| keepDraft | 7253 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7258 | 5 | — | 0110-giac-2.js |
| formStep | 7264 | 14 | — | 0110-giac-2.js |
| formClear | 7278 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7289 | 23 | — | 0110-giac-2.js |
| matrixCells | 7313 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7323 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7336 | 8 | — | 0110-giac-2.js |
| tableIn | 7353 | 18 | — | 0110-giac-2.js |
| splitRow | 7371 | 1 | — | 0110-giac-2.js |
| pasteValue | 7378 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7386 | 10 | — | 0110-giac-2.js |
| pastedValues | 7397 | 7 | — | 0110-giac-2.js |
| pastedCells | 7405 | 8 | — | 0110-giac-2.js |
| pasteText | 7415 | 6 | — | 0110-giac-2.js |
| clipApi | 7424 | 1 | — | 0110-giac-2.js |
| clipShow | 7427 | 4 | — | 0110-giac-2.js |
| clipLook | 7431 | 8 | — | 0110-giac-2.js |
| clipPaste | 7439 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7452 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7521 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7530 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7559 | 27 | — | 0110-giac-2.js |
| parseBlock | 7587 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7601 | 21 | — | 0110-giac-2.js |
| formPaste | 7622 | 28 | — | 0110-giac-2.js |
| splitTop | 7652 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7663 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7706 | 9 | — | 0110-giac-2.js |
| hasX | 7721 | 1 | — | 0110-giac-2.js |
| r6 | 7722 | 1 | — | 0110-giac-2.js |
| eqVars | 7723 | 4 | — | 0110-giac-2.js |
| formGraphable | 7727 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7747 | 12 | — | 0110-giac-2.js |
| around | 7759 | 1 | — | 0110-giac-2.js |
| pairText | 7760 | 1 | — | 0110-giac-2.js |
| formGraph | 7761 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7845 | 11 | — | 0120-giac-3.js |
| plotSystem | 7857 | 15 | — | 0120-giac-3.js |
| matrixRows | 7883 | 15 | — | 0120-giac-3.js |
| graphRoute | 7898 | 39 | — | 0120-giac-3.js |
| graphOf | 7937 | 23 | — | 0120-giac-3.js |
| graphLabel | 7961 | 2 | — | 0120-giac-3.js |
| plottable | 7968 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7977 | 1 | — | 0120-giac-3.js |
| beforeClose | 7979 | 4 | — | 0120-giac-3.js |
| selectBox | 7985 | 17 | — | 0120-giac-3.js |
| firstPart | 8004 | 1 | — | 0120-giac-3.js |
| referenceParts | 8018 | 1 | — | 0120-giac-3.js |
| referenceText | 8019 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8020 | 1 | — | 0120-giac-3.js |
| lineRefs | 8022 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8023 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8050 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8072 | 1 | — | 0120-giac-3.js |
| refsPut | 8074 | 22 | — | 0120-giac-3.js |
| putAns | 8102 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8113 | 1 | — | 0120-giac-3.js |
| isOwnName | 8124 | 1 | — | 0120-giac-3.js |
| ansApart | 8125 | 1 | — | 0120-giac-3.js |
| ansFixed | 8126 | 12 | — | 0120-giac-3.js |
| ansNot | 8138 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8152 | 1 | — | 0120-giac-3.js |
| hasConstant | 8185 | 4 | — | 0120-giac-3.js |
| rowValue | 8190 | 9 | — | 0120-giac-3.js |
| insertText | 8203 | 1 | — | 0120-giac-3.js |
| wrapValue | 8204 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8207 | 7 | — | 0120-giac-3.js |
| roundHowText | 8215 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8221 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8227 | 1 | — | 0120-giac-3.js |
| sureZeros | 8232 | 5 | — | 0120-giac-3.js |
| farFrom | 8238 | 8 | — | 0120-giac-3.js |
| halfUlp | 8247 | 1 | — | 0120-giac-3.js |
| keptValue | 8255 | 10 | — | 0120-giac-3.js |
| applyUnc | 8267 | 1 | — | 0120-giac-3.js |
| settlePM | 8272 | 1 | — | 0120-giac-3.js |
| settleUnc | 8277 | 23 | — | 0120-giac-3.js |
| pmRight | 8317 | 1 | — | 0120-giac-3.js |
| lossKind | 8318 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8333 | 1 | — | 0120-giac-3.js |
| lossFound | 8337 | 18 | — | 0120-giac-3.js |
| settleLoss | 8357 | 35 | — | 0120-giac-3.js |
| lossPreview | 8394 | 6 | — | 0120-giac-3.js |
| decParts | 8402 | 1 | — | 0120-giac-3.js |
| sigDigits | 8404 | 1 | — | 0120-giac-3.js |
| roundSig | 8406 | 1 | — | 0120-giac-3.js |
| decAgree | 8408 | 1 | — | 0120-giac-3.js |
| curPrecision | 8410 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8414 | 1 | — | 0120-giac-3.js |
| ansBack | 8430 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8448 | 1 | — | 0120-giac-3.js |
| bigGet | 8454 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8457 | 1 | — | 0120-giac-3.js |
| bigTried | 8458 | 1 | — | 0120-giac-3.js |
| hpGet | 8459 | 1 | — | 0120-giac-3.js |
| selUnc | 8463 | 5 | — | 0120-giac-3.js |
| lineUsable | 8469 | 1 | — | 0120-giac-3.js |
| refApprox | 8471 | 7 | — | 0120-giac-3.js |
| refineRefs | 8482 | 36 | — | 0120-giac-3.js |
| askExact | 8528 | 8 | — | 0120-giac-3.js |
| askValue | 8536 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8546 | 23 | — | 0120-giac-3.js |
| knowSure | 8571 | 26 | — | 0120-giac-3.js |
| sureRefs | 8598 | 6 | — | 0120-giac-3.js |
| lineAgain | 8609 | 1 | — | 0120-giac-3.js |
| ungrouped | 8610 | 1 | — | 0120-giac-3.js |
| bigExact | 8611 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8652 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8664 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8670 | 4 | — | 0120-giac-3.js |
| insertResult | 8675 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8714 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8723 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8725 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8731 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8732 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8740 | 1 | — | 0120-giac-3.js |
| renderHistory | 8748 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8787 | 4 | — | 0120-giac-3.js |
| drawOlder | 8791 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8806 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8810 | 12 | — | 0120-giac-3.js |
| historyItem | 8823 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8886 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8912 | 16 | — | 0120-giac-3.js |
| oneItems | 8935 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8936 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8937 | 11 | — | 0120-giac-3.js |
| oneLines | 8948 | 14 | — | 0120-giac-3.js |
| edgeFade | 8964 | 6 | — | 0120-giac-3.js |
| fadeSel | 8974 | 1 | — | 0120-giac-3.js |
| fadesIn | 8975 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8988 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9000 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9031 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9083 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9084 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9092 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9127 | 1 | — | 0120-giac-3.js |
| historyMenu | 9128 | 93 | — | 0120-giac-3.js |
| functionOfX | 9224 | 8 | — | 0120-giac-3.js |
| outerParens | 9233 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9252 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9311 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9321 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9331 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9344 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9349 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9361 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9363 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9376 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9379 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9399 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9405 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9406 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9413 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9443 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9444 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9448 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9466 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9584 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9631 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9822 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9884 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9919 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9940 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11054 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11068 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11071 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11077 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11078 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11095 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11099 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11100 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11112 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11122 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11184 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11224 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11357 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11399 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11406 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11407 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11419 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11420 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11421 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11422 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11428 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11454 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11468 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11475 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11491 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11559 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11601 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11610 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11619 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11628 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11638 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11654 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11662 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11668 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11684 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11689 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11701 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11702 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11704 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11707 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11713 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11726 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11727 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11729 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11736 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11754 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11765 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11770 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11784 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11800 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11807 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11815 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11816 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11865 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11867 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11914 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11932 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11940 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11961 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11962 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11975 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11991 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12025 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12039 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12046 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12047 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12059 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12064 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12225 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12235 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12253 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12262 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12283 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12289 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12310 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12316 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12326 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12341 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12373 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12378 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12417 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12447 | 4 | — | 0150-a-line-of-the.js |
| layers | 12451 | 17 | — | 0150-a-line-of-the.js |
| panel | 12470 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12515 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12590 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12598 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12615 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12666 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12696 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12723 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12728 | 14 | — | 0160-examples.js |
| runStarter | 12742 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12752 | 1 | — | 0160-examples.js |
| useExample | 12894 | 4 | — | 0160-examples.js |
| openExamples | 12898 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12934 | 8 | — | 0170-catalogs.js |
| readCatalog | 12942 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12996 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13004 | 7 | — | 0170-catalogs.js |
| catName | 13052 | 1 | — | 0170-catalogs.js |
| openCatalog | 13214 | 68 | — | 0170-catalogs.js |
| localName | 13287 | 8 | — | 0170-catalogs.js |
| catalogRow | 13295 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13335 | 6 | — | 0170-catalogs.js |
| argSep | 13343 | 1 | — | 0170-catalogs.js |
| syntaxText | 13344 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13355 | 4 | — | 0170-catalogs.js |
| useItem | 13359 | 5 | — | 0170-catalogs.js |
| unitText | 13402 | 5 | — | 0170-catalogs.js |
| loadSugData | 13407 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13414 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13442 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13458 | 15 | — | 0170-catalogs.js |
| unitsIn | 13475 | 14 | — | 0170-catalogs.js |
| unitNote | 13489 | 1 | — | 0170-catalogs.js |
| conversionChips | 13517 | 13 | — | 0170-catalogs.js |
| nameChips | 13532 | 40 | — | 0170-catalogs.js |
| unitCategory | 13573 | 4 | — | 0170-catalogs.js |
| showSuggest | 13577 | 11 | — | 0170-catalogs.js |
| applySuggest | 13589 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13616 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13658 | 62 | — | 0170-catalogs.js |
| argContext | 13726 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13744 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13781 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13813 | 1 | — | 0180-plot.js |
| topParts | 13815 | 12 | — | 0180-plot.js |
| topEquals | 13828 | 9 | — | 0180-plot.js |
| polarText | 13838 | 1 | — | 0180-plot.js |
| lineItems | 13840 | 28 | — | 0180-plot.js |
| equal2dKey | 13872 | 1 | — | 0180-plot.js |
| equal2dFor | 13873 | 9 | — | 0180-plot.js |
| plotItems | 13882 | 7 | — | 0180-plot.js |
| itemDefines | 13892 | 1 | — | 0180-plot.js |
| boxKind | 13907 | 1 | — | 0180-plot.js |
| tRange | 13909 | 1 | — | 0180-plot.js |
| sampleCurve | 13911 | 28 | — | 0180-plot.js |
| marchCells | 13941 | 48 | — | 0180-plot.js |
| gridAxis | 13989 | 1 | — | 0180-plot.js |
| computeImplicit | 13991 | 50 | — | 0180-plot.js |
| implicitWindow | 14042 | 8 | — | 0180-plot.js |
| shownExpr | 14053 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14065 | 1 | — | 0190-sliders.js |
| fkLetters | 14068 | 4 | — | 0190-sliders.js |
| sliderLetters | 14072 | 10 | — | 0190-sliders.js |
| withSliders | 14083 | 4 | — | 0190-sliders.js |
| sliderOf | 14090 | 9 | — | 0190-sliders.js |
| sliderSet | 14099 | 5 | — | 0190-sliders.js |
| sliderValues | 14104 | 5 | — | 0190-sliders.js |
| sliderShown | 14109 | 1 | — | 0190-sliders.js |
| sliderBox | 14112 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14240 | 22 | — | 0190-sliders.js |
| sliderGif | 14264 | 39 | — | 0190-sliders.js |
| frameWithBand | 14304 | 12 | — | 0190-sliders.js |
| closedCurve | 14318 | 6 | — | 0190-sliders.js |
| selfCrossings | 14330 | 35 | — | 0190-sliders.js |
| crossesItself | 14365 | 40 | — | 0190-sliders.js |
| polarCover | 14414 | 42 | — | 0190-sliders.js |
| overlapShare | 14456 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14496 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14527 | 1 | — | 0190-sliders.js |
| curveValue | 14528 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14549 | 23 | — | 0190-sliders.js |
| computeCurves | 14572 | 12 | — | 0190-sliders.js |
| curvesBox | 14585 | 8 | — | 0190-sliders.js |
| drawCurves | 14593 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14613 | 10 | — | 0190-sliders.js |
| openPlot | 14623 | 213 | — | 0190-sliders.js |
| openPlotWith | 14844 | 30 | — | 0190-sliders.js |
| askEngine | 14879 | 4 | — | 0190-sliders.js |
| askNumber | 14888 | 4 | — | 0190-sliders.js |
| askText | 14894 | 1 | — | 0190-sliders.js |
| withoutC | 14898 | 8 | — | 0190-sliders.js |
| applyPending | 14907 | 45 | — | 0190-sliders.js |
| compute | 14952 | 98 | — | 0190-sliders.js |
| autoView | 15050 | 50 | — | 0190-sliders.js |
| ctlRoom | 15101 | 4 | — | 0190-sliders.js |
| withoutRoom | 15106 | 5 | — | 0190-sliders.js |
| gifRoom | 15112 | 5 | — | 0190-sliders.js |
| niceStep | 15117 | 6 | — | 0190-sliders.js |
| fmt | 15124 | 7 | — | 0190-sliders.js |
| gridValues | 15133 | 8 | — | 0190-sliders.js |
| viewOk | 15142 | 4 | — | 0190-sliders.js |
| draw | 15146 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15257 | 27 | — | 0190-sliders.js |
| shortValue | 15286 | 10 | — | 0190-sliders.js |
| zoom | 15296 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15327 | 134 | — | 0190-sliders.js |
| showPoint | 15461 | 22 | — | 0190-sliders.js |
| setItems | 15484 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15516 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15564 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15565 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15570 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15586 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15590 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15591 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15606 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15635 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15645 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15670 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15731 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15736 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15737 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15739 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15743 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15754 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15765 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15775 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15801 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15819 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15843 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15855 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15864 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15867 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15869 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15877 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15897 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15920 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15928 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15930 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15944 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15970 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15972 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15978 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15993 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16001 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16003 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16023 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16046 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16052 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16059 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16081 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16112 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16118 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16128 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16160 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16180 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16182 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16192 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16210 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16218 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16225 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16242 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16254 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16267 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16269 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16274 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16280 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16281 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16283 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16284 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16291 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16301 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16309 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16361 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16366 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16374 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16389 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16421 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16490 | 65 | — | 0230-area.js |
| syncAreaBox | 16556 | 8 | — | 0230-area.js |
| setAreaOpen | 16566 | 11 | — | 0230-area.js |
| revToggled | 16579 | 11 | — | 0230-area.js |
| revFailed | 16598 | 6 | — | 0230-area.js |
| revLit | 16604 | 1 | — | 0230-area.js |
| revTo3d | 16605 | 25 | — | 0230-area.js |
| revHint | 16632 | 13 | — | 0230-area.js |
| revReady | 16647 | 7 | — | 0230-area.js |
| buildShapes | 16658 | 27 | — | 0230-area.js |
| buildShapes2d | 16685 | 1 | — | 0230-area.js |
| drawShape2d | 16688 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16700 | 23 | — | 0230-area.js |
| areaG | 16723 | 1 | — | 0230-area.js |
| areaTyped | 16727 | 1 | — | 0230-area.js |
| areaPairChanged | 16728 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16800 | 16 | — | 0230-area.js |
| findCrossings | 16820 | 44 | — | 0230-area.js |
| crossingsOver | 16867 | 12 | — | 0230-area.js |
| niceNumber | 16881 | 14 | — | 0230-area.js |
| short | 16895 | 1 | — | 0230-area.js |
| splitRoots | 16897 | 8 | — | 0230-area.js |
| computeArea | 16908 | 12 | — | 0230-area.js |
| areaNotDrawn | 16921 | 10 | — | 0230-area.js |
| areaKey | 16932 | 4 | — | 0230-area.js |
| showAreaMode | 16936 | 7 | — | 0230-area.js |
| setAreaMode | 16943 | 11 | — | 0230-area.js |
| revealArea | 16955 | 9 | — | 0230-area.js |
| computeAreaOnly | 16965 | 95 | — | 0230-area.js |
| seriesY | 17062 | 11 | — | 0230-area.js |
| drawArea | 17073 | 88 | — | 0230-area.js |
| fmtK | 17162 | 5 | — | 0230-area.js |
| revState | 17168 | 4 | — | 0230-area.js |
| revUndoable | 17172 | 12 | — | 0230-area.js |
| revRestore | 17184 | 7 | — | 0230-area.js |
| revOpen | 17192 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17211 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17212 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17214 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17219 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17231 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17234 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17247 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17262 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17311 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17318 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17325 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17336 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17359 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17380 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17394 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17404 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17408 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17463 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17465 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17611 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17638 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17729 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17875 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17907 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17920 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17936 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17937 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17939 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17951 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17964 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17971 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17975 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17986 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18192 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18209 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18375 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18393 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18396 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18420 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18440 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18447 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18472 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18485 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18551 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18664 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18699 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18712 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18742 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18764 | 1 | — | 0260-volume.js |
| shapeTo3d | 18766 | 7 | — | 0260-volume.js |
| buildVolume3d | 18773 | 146 | — | 0260-volume.js |
| volumeAuto | 18921 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18933 | 7 | — | 0260-volume.js |
| drawSphere | 18942 | 26 | — | 0260-volume.js |
| clearVolume | 18969 | 8 | — | 0260-volume.js |
| setVolumeShade | 18979 | 15 | — | 0260-volume.js |
| solidNow | 19002 | 7 | — | 0260-volume.js |
| showSolidValues | 19009 | 17 | — | 0260-volume.js |
| solidRefresh | 19027 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19032 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19039 | 30 | — | 0260-volume.js |
| volumeSetup | 19070 | 10 | — | 0260-volume.js |
| realRegion | 19090 | 10 | — | 0260-volume.js |
| findRealRegion | 19100 | 58 | — | 0260-volume.js |
| signChanges | 19159 | 9 | — | 0260-volume.js |
| polar | 19168 | 1 | — | 0260-volume.js |
| regionExpr | 19171 | 6 | — | 0260-volume.js |
| regionNumeric | 19179 | 10 | — | 0260-volume.js |
| regionDigits | 19190 | 1 | — | 0260-volume.js |
| regionExact | 19196 | 1 | — | 0260-volume.js |
| regionIntegral | 19199 | 8 | — | 0260-volume.js |
| aboutValue | 19208 | 1 | — | 0260-volume.js |
| computeVolume | 19211 | 32 | — | 0260-volume.js |
| encOffer | 19246 | 9 | — | 0260-volume.js |
| computeSurface | 19257 | 71 | — | 0260-volume.js |
| encD | 19351 | 1 | — | 0260-volume.js |
| encGrid | 19353 | 5 | — | 0260-volume.js |
| encParts | 19359 | 22 | — | 0260-volume.js |
| encEdge | 19383 | 14 | — | 0260-volume.js |
| nearSimples | 19398 | 12 | — | 0260-volume.js |
| nearSimple | 19410 | 1 | — | 0260-volume.js |
| shiftSq | 19412 | 1 | — | 0260-volume.js |
| encValues | 19414 | 1 | — | 0260-volume.js |
| encRound | 19416 | 39 | — | 0260-volume.js |
| encRect | 19457 | 33 | — | 0260-volume.js |
| encSum | 19492 | 28 | — | 0260-volume.js |
| encNumeric | 19522 | 6 | — | 0260-volume.js |
| encText | 19529 | 12 | — | 0260-volume.js |
| encExpr | 19543 | 13 | — | 0260-volume.js |
| encIntegral | 19558 | 20 | — | 0260-volume.js |
| encRegion | 19581 | 34 | — | 0260-volume.js |
| computeEnclosed | 19616 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19706 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19707 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19720 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19732 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19753 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19755 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19855 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19928 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19945 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19945 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19947 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19955 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19970 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19978 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19984 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20019 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20029 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20041 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20125 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20131 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20140 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20219 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20221 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20230 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20255 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20286 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20352 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20372 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20385 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20396 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20397 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20403 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20461 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20462 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20462 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20463 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20464 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20465 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20466 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20503 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20517 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20518 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20524 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20548 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20557 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20592 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20599 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20602 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20609 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20627 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20634 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20662 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20669 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20674 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20675 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20865 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20878 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20928 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20936 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20952 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20986 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21004 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21005 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21012 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21018 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21030 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21035 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21050 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21069 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21090 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21140 | 10 | — | 0290-3d-plot-1.js |
| labText | 21151 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21154 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21155 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21166 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21181 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21186 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21205 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21220 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21249 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21251 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21253 | 1 | — | 0290-3d-plot-1.js |
| digits | 21255 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21265 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21269 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21276 | 29 | — | 0290-3d-plot-1.js |
| digText | 21306 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21315 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21317 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21319 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21323 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21335 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21415 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21424 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21440 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21447 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21620 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21647 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21676 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21697 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21709 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21722 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21735 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21793 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21796 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21825 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21903 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21934 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21975 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22020 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22027 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22033 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22042 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22047 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22053 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22054 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22055 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22059 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22060 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22061 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22069 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22121 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22145 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22202 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22232 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22265 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22289 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22296 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22355 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22362 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22573 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22592 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22635 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22638 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22639 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22641 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22645 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22651 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22766 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22815 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22835 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22970 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22983 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23040 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23161 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23326 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23369 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23570 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23591 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23593 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23604 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23623 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23654 | 1 | — | 0310-3d-plot-3.js |
| pp | 23656 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23659 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23666 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23676 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23683 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23721 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23761 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23769 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23776 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23806 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23808 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23815 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23832 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23846 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23921 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24036 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24106 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24135 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24188 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24213 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24272 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24284 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24536 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24540 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25327 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25340 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25361 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25392 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25612 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25613 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25615 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25624 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25625 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25627 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25630 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25631 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25637 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25648 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25649 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25662 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25695 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25709 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25729 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25752 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25776 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25796 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25813 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25818 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25824 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25838 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25839 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25856 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25882 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25893 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25917 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25930 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25957 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26500 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26506 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26508 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26527 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26585 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26589 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26595 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26603 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26616 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26821 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26883 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26886 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26889 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26890 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26891 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26917 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26924 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26936 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26945 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26965 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26988 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26994 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26998 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27017 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27055 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27099 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27133 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27135 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27136 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27142 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27144 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27156 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27169 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27181 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27192 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27211 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27224 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27246 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27253 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27265 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27270 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27315 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27343 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27358 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27406 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27629 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27654 | 14 | — | 0380-user-definitions.js |
| noteNames | 27669 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27688 | 8 | — | 0380-user-definitions.js |
| noArgument | 27697 | 1 | — | 0380-user-definitions.js |
| savedForm | 27699 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27704 | 30 | — | 0380-user-definitions.js |
| renameDef | 27738 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27749 | 5 | — | 0380-user-definitions.js |
| defsNow | 27755 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27761 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27777 | 1 | — | 0380-user-definitions.js |
| openDefs | 27778 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27933 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27941 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27960 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27988 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27998 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27999 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28008 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28019 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28029 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28073 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28094 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28106 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28119 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28132 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28133 | 28 | — | 0400-history-search-selection.js |
| selKey | 28166 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28167 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28191 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28216 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28224 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28253 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28261 | 12 | — | 0400-history-search-selection.js |
| selMore | 28273 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28346 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28351 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28363 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28364 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28380 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28389 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28419 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28433 | 7 | — | 0410-memory-keys.js |
| showMemory | 28440 | 10 | — | 0410-memory-keys.js |
| memOp | 28456 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28475 | 1 | — | 0410-memory-keys.js |
| memRecall | 28484 | 3 | — | 0410-memory-keys.js |
| memAdd | 28489 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28559 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28565 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28582 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28587 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28604 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28614 | 5 | — | 0420-what-is-new.js |
| CARDS | 28621 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28629 | 5 | — | 0420-what-is-new.js |
| closeNews | 28636 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28637 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28681 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28704 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28705 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28708 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28719 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28721 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28750 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28760 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28765 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28774 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28824 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28826 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28842 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28852 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28862 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28870 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28872 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28893 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28915 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28933 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28942 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28959 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28962 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28968 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28977 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28987 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28998 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29023 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29027 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29034 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29055 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29056 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29070 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29076 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29082 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29097 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29201 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29208 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29236 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29242 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29251 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29258 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29265 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29267 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29273 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29278 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29283 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29284 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29285 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29294 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29299 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29310 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29317 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29341 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29344 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29361 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29392 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29399 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29402 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29405 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29409 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29420 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29439 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29661 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29679 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29681 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29689 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29693 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29700 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29709 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29716 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29723 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29751 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29752 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29756 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29768 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29782 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29844 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29877 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29964 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29977 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30014 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30016 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30018 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30021 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30028 | 1 | — | 0440-everyday-calculations.js |
| grown | 30031 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30033 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30112 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30114 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30153 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30160 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30162 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30163 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30165 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30165 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30167 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30169 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30172 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30176 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30176 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30178 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30179 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30180 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30182 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30184 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30197 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30201 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30202 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30206 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30265 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30275 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30285 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30383 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30457 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30506 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30583 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30627 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30637 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30697 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30704 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30706 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30726 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30727 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30728 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30730 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30733 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30734 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30780 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30795 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30799 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30805 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30811 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30858 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30874 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30876 | 5 | — | 0460-statistics-1.js |
| statNum | 30882 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30897 | 5 | — | 0460-statistics-1.js |
| statVal | 30906 | 4 | — | 0460-statistics-1.js |
| statPlain | 30918 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30929 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30941 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30953 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30966 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30973 | 4 | — | 0460-statistics-1.js |
| statMedian | 30983 | 1 | — | 0460-statistics-1.js |
| statSum | 30987 | 5 | — | 0460-statistics-1.js |
| statOne | 30993 | 17 | — | 0460-statistics-1.js |
| allSame | 31013 | 1 | — | 0460-statistics-1.js |
| statLine | 31016 | 17 | — | 0460-statistics-1.js |
| statR2 | 31035 | 10 | — | 0460-statistics-1.js |
| statModels | 31046 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31166 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31180 | 1 | — | 0460-statistics-1.js |
| notePut | 31181 | 1 | — | 0460-statistics-1.js |
| noteSum | 31182 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31183 | 21 | — | 0460-statistics-1.js |
| slipKey | 31232 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31234 | 155 | — | 0460-statistics-1.js |
| importDecode | 31404 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31422 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31443 | 7 | — | 0460-statistics-1.js |
| importParse | 31451 | 33 | — | 0460-statistics-1.js |
| importFailText | 31484 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31497 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31512 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31588 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31612 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31618 | 2 | — | 0460-statistics-1.js |
| noteWord | 31622 | 1 | — | 0460-statistics-1.js |
| noteUses | 31624 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31638 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32332 | 9 | — | 0470-statistics-2.js |
| DISTS | 32342 | 7 | — | 0470-statistics-2.js |
| distCheck | 32351 | 7 | — | 0470-statistics-2.js |
| distPdf | 32359 | 14 | — | 0470-statistics-2.js |
| distMoments | 32394 | 7 | — | 0470-statistics-2.js |
| distRange | 32401 | 8 | — | 0470-statistics-2.js |
| distExpr | 32415 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32432 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32475 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32503 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32519 | 8 | — | 0470-statistics-2.js |
| tickNum | 32527 | 1 | — | 0470-statistics-2.js |
| binStep | 32531 | 10 | — | 0470-statistics-2.js |
| statPoly | 32542 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32563 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32565 | 1 | — | 0470-statistics-2.js |
| statsNow | 32571 | 1 | — | 0470-statistics-2.js |
| statsWith | 32578 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32590 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32613 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32627 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33377 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33381 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33382 | 1 | — | 0470-statistics-2.js |
| unitKind | 33393 | 1 | — | 0470-statistics-2.js |
| convUnits | 33396 | 1 | — | 0470-statistics-2.js |
| unitShort | 33398 | 1 | — | 0470-statistics-2.js |
| unitName | 33400 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33402 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33403 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33405 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33407 | 4 | — | 0470-statistics-2.js |
| plainText | 33417 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33419 | 6 | — | 0470-statistics-2.js |
| currencySign | 33426 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33431 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33433 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33436 | 1 | — | 0470-statistics-2.js |
| unitParts | 33438 | 12 | — | 0470-statistics-2.js |
| unitFind | 33451 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33465 | 33 | — | 0470-statistics-2.js |
| openConverter | 33500 | 5 | — | 0470-statistics-2.js |
| convertPane | 33512 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33519 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33973 | 1 | — | 0480-tools-1.js |
| toolMatches | 33974 | 6 | — | 0480-tools-1.js |
| toolTexts | 33985 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33998 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34007 | 4 | — | 0480-tools-1.js |
| toolMoment | 34016 | 1 | — | 0480-tools-1.js |
| toolCopy | 34017 | 1 | — | 0480-tools-1.js |
| toolKeep | 34018 | 1 | — | 0480-tools-1.js |
| toolMemo | 34020 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34021 | 1 | — | 0480-tools-1.js |
| itApi | 34022 | 8 | — | 0480-tools-1.js |
| loadCAD | 34031 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34037 | 4 | — | 0480-tools-1.js |
| cadApi | 34041 | 12 | — | 0480-tools-1.js |
| openCAD | 34053 | 4 | — | 0480-tools-1.js |
| pickCad | 34059 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34084 | 8 | — | 0480-tools-1.js |
| cadArrived | 34092 | 26 | — | 0480-tools-1.js |
| loadAR | 34119 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34122 | 4 | — | 0480-tools-1.js |
| arApi | 34128 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34135 | 3 | — | 0480-tools-1.js |
| loadTech | 34141 | 4 | — | 0480-tools-1.js |
| jsonOf | 34145 | 1 | — | 0480-tools-1.js |
| techApi | 34146 | 23 | — | 0480-tools-1.js |
| openTech | 34169 | 3 | — | 0480-tools-1.js |
| openToolLine | 34173 | 1 | — | 0480-tools-1.js |
| itKindOf | 34178 | 17 | — | 0480-tools-1.js |
| itWork | 34195 | 4 | — | 0480-tools-1.js |
| itPreview | 34200 | 8 | — | 0480-tools-1.js |
| itCommit | 34209 | 13 | — | 0480-tools-1.js |
| updateItBand | 34225 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34241 | 3 | — | 0480-tools-1.js |
| useTool | 34244 | 11 | — | 0480-tools-1.js |
| toolRow | 34255 | 5 | — | 0480-tools-1.js |
| openTools | 34260 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34326 | 2 | — | 0480-tools-1.js |
| PV | 34329 | 23 | — | 0480-tools-1.js |
| PHYS | 34354 | 146 | — | 0480-tools-1.js |
| sigDigits | 34501 | 8 | — | 0480-tools-1.js |
| sigRound | 34513 | 16 | — | 0480-tools-1.js |
| unitShow | 34530 | 1 | — | 0480-tools-1.js |
| supNum | 34531 | 1 | — | 0480-tools-1.js |
| unitDim | 34534 | 8 | — | 0480-tools-1.js |
| closedExpr | 34545 | 1 | — | 0480-tools-1.js |
| physValue | 34546 | 16 | — | 0480-tools-1.js |
| physParse | 34563 | 6 | — | 0480-tools-1.js |
| physAsk | 34582 | 1 | — | 0480-tools-1.js |
| physGate | 34584 | 21 | — | 0480-tools-1.js |
| physSolve | 34605 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34657 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34854 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34855 | 1 | — | 0480-tools-1.js |
| prRng | 34858 | 5 | — | 0480-tools-1.js |
| prGcd | 34863 | 1 | — | 0480-tools-1.js |
| prQ | 34864 | 1 | — | 0480-tools-1.js |
| prQtext | 34865 | 1 | — | 0480-tools-1.js |
| prPoly | 34868 | 9 | — | 0480-tools-1.js |
| prMake | 34878 | 75 | — | 0480-tools-1.js |
| prSteps | 34954 | 1 | — | 0480-tools-1.js |
| prAsk | 34955 | 6 | — | 0480-tools-1.js |
| prAnswer | 34962 | 8 | — | 0480-tools-1.js |
| prParts | 34971 | 7 | — | 0480-tools-1.js |
| prJudge | 34979 | 23 | — | 0480-tools-1.js |
| prHint | 35003 | 11 | — | 0480-tools-1.js |
| prRedo | 35014 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35015 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35016 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35020 | 2 | — | 0480-tools-1.js |
| prIsIT | 35022 | 1 | — | 0480-tools-1.js |
| prSub | 35023 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35024 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35025 | 76 | — | 0480-tools-1.js |
| prAskIT | 35101 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35127 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35139 | 18 | — | 0480-tools-1.js |
| prHintIT | 35158 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35186 | 32 | — | 0480-tools-1.js |
| itGoName | 35334 | 6 | — | 0490-tools-2.js |
| itGo | 35340 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35345 | 23 | — | 0490-tools-2.js |
| openITIndex | 35368 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35382 | 13 | — | 0490-tools-2.js |
| prPrint | 35395 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35405 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35515 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35599 | 1 | — | 0490-tools-2.js |
| cardOf | 35608 | 1 | — | 0490-tools-2.js |
| levelName | 35609 | 1 | — | 0490-tools-2.js |
| openLearn | 35610 | 30 | — | 0490-tools-2.js |
| cardGraph | 35641 | 37 | — | 0490-tools-2.js |
| cardExample | 35682 | 18 | — | 0490-tools-2.js |
| cardSection | 35700 | 1 | — | 0490-tools-2.js |
| symLearned | 35717 | 1 | — | 0490-tools-2.js |
| symDictInto | 35718 | 25 | — | 0490-tools-2.js |
| symExample | 35747 | 7 | — | 0490-tools-2.js |
| symSlider | 35755 | 28 | — | 0490-tools-2.js |
| openSymCard | 35784 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35811 | 33 | — | 0490-tools-2.js |
| openCard | 35845 | 34 | — | 0490-tools-2.js |
| autoArgs | 35880 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35881 | 27 | — | 0490-tools-2.js |
| keyWhere | 35912 | 8 | — | 0490-tools-2.js |
| howShown | 35920 | 1 | — | 0490-tools-2.js |
| howGo | 35921 | 1 | — | 0490-tools-2.js |
| howRow | 35922 | 9 | — | 0490-tools-2.js |
| cardForLine | 35932 | 24 | — | 0490-tools-2.js |
| cardKeys | 35957 | 1 | — | 0490-tools-2.js |
| cardHow | 35962 | 7 | — | 0490-tools-2.js |
| lsE | 35970 | 1 | — | 0490-tools-2.js |
| lsS | 35971 | 1 | — | 0490-tools-2.js |
| ownText | 35973 | 1 | — | 0490-tools-2.js |
| lessonFill | 35984 | 10 | — | 0490-tools-2.js |
| prHow | 35996 | 1 | — | 0490-tools-2.js |
| unitSheet | 35999 | 10 | — | 0490-tools-2.js |
| newestLine | 36012 | 1 | — | 0490-tools-2.js |
| openToolId | 36013 | 1 | — | 0490-tools-2.js |
| open3dTry | 36014 | 7 | — | 0490-tools-2.js |
| needLine | 36021 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36022 | 36 | — | 0490-tools-2.js |
| openAppCard | 36058 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36077 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36082 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36090 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36102 | 8 | — | 0500-lists.js |
| openLists | 36110 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36134 | 2 | — | 0510-result-actions.js |
| copyActs | 36136 | 1 | — | 0510-result-actions.js |
| valueSheet | 36137 | 6 | — | 0510-result-actions.js |
| resultSheet | 36151 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36164 | 7 | — | 0510-result-actions.js |
| keepResult | 36179 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36189 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36362 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36570 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36613 | 1 | — | 0520-settings.js |
| updateChips | 36614 | 12 | — | 0520-settings.js |
| fitBar | 36634 | 6 | — | 0520-settings.js |
| fitEntry | 36659 | 27 | — | 0520-settings.js |
| fieldInSight | 36688 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36698 | 10 | — | 0520-settings.js |
| precisionOther | 36709 | 6 | — | 0520-settings.js |
| cycle | 36715 | 7 | — | 0520-settings.js |
| quickNow | 36726 | 1 | — | 0520-settings.js |
| quickSheet | 36727 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36749 | 6 | — | 0520-settings.js |
| saveSettings | 36760 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36778 | 5 | — | 0530-about.js |
| shareApp | 36784 | 6 | — | 0530-about.js |
| sendFeedback | 36792 | 9 | — | 0530-about.js |
| openAbout | 36801 | 51 | — | 0530-about.js |
| loadLicenses | 36853 | 10 | — | 0530-about.js |
| openLicenses | 36863 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36892 | 1 | — | 0540-pro.js |
| proPrompt | 36898 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36935 | 5 | — | 0540-pro.js |
| openTerms | 36943 | 1 | — | 0540-pro.js |
| cautionLine | 36949 | 4 | — | 0540-pro.js |
| joinSentences | 36954 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36959 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36971 | 1 | — | 0540-pro.js |
| PRO_LINE | 36973 | 24 | — | 0540-pro.js |
| PRO_INFO | 36998 | 32 | — | 0540-pro.js |
| proFeatures | 37034 | 7 | — | 0540-pro.js |
| proIco | 37064 | 6 | — | 0540-pro.js |
| freeFeatures | 37071 | 6 | — | 0540-pro.js |
| openPro | 37077 | 7 | — | 0540-pro.js |
| proStrip | 37088 | 18 | — | 0540-pro.js |
| fillPro | 37106 | 78 | — | 0540-pro.js |
| buyPro | 37184 | 4 | — | 0540-pro.js |
| restorePro | 37188 | 5 | — | 0540-pro.js |
| proChanged | 37194 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37210 | 30 | — | 0550-export.js |
| plainNumber | 37245 | 4 | — | 0550-export.js |
| clearHistImport | 37257 | 4 | histImport | 0550-export.js |
| importHistory | 37261 | 6 | histImport | 0550-export.js |
| csvContext | 37282 | 6 | — | 0550-export.js |
| readContext | 37288 | 13 | — | 0550-export.js |
| mapSnapshot | 37301 | 1 | — | 0550-export.js |
| fitFormOk | 37306 | 1 | — | 0550-export.js |
| histArith | 37307 | 1 | — | 0550-export.js |
| histValueOk | 37308 | 1 | — | 0550-export.js |
| saysExact | 37311 | 1 | — | 0550-export.js |
| keptValueOk | 37312 | 1 | — | 0550-export.js |
| histDec | 37320 | 1 | — | 0550-export.js |
| histKindCell | 37328 | 1 | — | 0550-export.js |
| histValueCell | 37336 | 1 | — | 0550-export.js |
| histSolFits | 37339 | 9 | — | 0550-export.js |
| histValueFits | 37351 | 21 | — | 0550-export.js |
| histToolFromFile | 37376 | 15 | — | 0550-export.js |
| exprForm | 37395 | 1 | — | 0550-export.js |
| histKeyExpr | 37396 | 1 | — | 0550-export.js |
| histFromComma | 37398 | 7 | — | 0550-export.js |
| histFromFile | 37409 | 6 | — | 0550-export.js |
| histExprFromFile | 37418 | 4 | — | 0550-export.js |
| histMinute | 37424 | 1 | — | 0550-export.js |
| histFileSame | 37437 | 23 | — | 0550-export.js |
| histAnswerKey | 37463 | 6 | — | 0550-export.js |
| histSameLine | 37472 | 2 | — | 0550-export.js |
| renumberRead | 37478 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37493 | 6 | — | 0550-export.js |
| parseHistoryFile | 37500 | 94 | — | 0550-export.js |
| histCsvKey | 37619 | 1 | — | 0550-export.js |
| readHistoryFile | 37628 | 85 | histPinned | 0550-export.js |
| historyFileText | 37717 | 1 | — | 0550-export.js |
| exportHistory | 37720 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37751 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37756 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37764 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37774 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37780 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37789 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37807 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37837 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37860 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37867 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37904 | 7 | — | 0570-back-pause.js |
| resetKeys | 37915 | 5 | — | 0570-back-pause.js |
| resetSheet | 37920 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37945 | 12 | — | 0570-back-pause.js |
| undoReady | 37959 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37963 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37965 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37968 | 7 | — | 0570-back-pause.js |
| resetAll | 37975 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38005 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38014 | 23 | — | 0570-back-pause.js |
| defsOf | 38037 | 1 | — | 0570-back-pause.js |
| namesGone | 38039 | 10 | — | 0570-back-pause.js |
| putBackLater | 38052 | 7 | — | 0570-back-pause.js |
| lostSheet | 38061 | 10 | — | 0570-back-pause.js |
| resetUndo | 38071 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38132 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38141 | 4 | — | 0570-back-pause.js |
| plainObj | 38145 | 1 | — | 0570-back-pause.js |
| keptInner | 38147 | 1 | — | 0570-back-pause.js |
| nameOk | 38149 | 1 | — | 0570-back-pause.js |
| textOk | 38150 | 1 | — | 0570-back-pause.js |
| defVarOk | 38151 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38152 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38155 | 2 | — | 0570-back-pause.js |
| backupValue | 38158 | 57 | — | 0570-back-pause.js |
| backupCheck | 38218 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38267 | 4 | — | 0570-back-pause.js |
| utf8Size | 38292 | 10 | — | 0570-back-pause.js |
| megabytes | 38302 | 1 | — | 0570-back-pause.js |
| groupedInt | 38303 | 1 | — | 0570-back-pause.js |
| backupOver | 38305 | 35 | — | 0570-back-pause.js |
| backupData | 38341 | 24 | — | 0570-back-pause.js |
| backupExport | 38365 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38402 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38416 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38434 | 13 | — | 0570-back-pause.js |
| backupArrived | 38448 | 7 | — | 0570-back-pause.js |
| backupSheet | 38456 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38486 | 1 | — | 0570-back-pause.js |
| defineEach | 38488 | 13 | — | 0570-back-pause.js |
| backupApply | 38501 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38552 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38553 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38586 | 3 | — | 0580-boot.js |
| activeSkin | 38589 | 1 | — | 0580-boot.js |
| skinFace | 38591 | 6 | — | 0580-boot.js |
| openSettingAt | 38598 | 8 | — | 0580-boot.js |
| openThemes | 38607 | 5 | — | 0580-boot.js |
| closeSkinTip | 38617 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38618 | 21 | skinTip | 0580-boot.js |
| tellBars | 38642 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38652 | 7 | — | 0580-boot.js |
| addKeyHint | 38660 | 4 | — | 0580-boot.js |
| syncKeyHints | 38664 | 6 | — | 0580-boot.js |
| fitKeyHints | 38672 | 13 | — | 0580-boot.js |
| applyTheme | 38686 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38717 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38742 | 19 | — | 0580-boot.js |
| chooseLanguage | 38764 | 5 | — | 0580-boot.js |
| langAutoLabel | 38770 | 5 | — | 0580-boot.js |
| langAutoNote | 38775 | 1 | — | 0580-boot.js |
| setLanguage | 38776 | 25 | — | 0580-boot.js |
| boot | 38825 | 29 | — | 0580-boot.js |
| startupMark | 38859 | 8 | — | 0580-boot.js |
| startEngine | 38867 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
